import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { v7 as uuid } from "uuid";
import { eq } from "drizzle-orm";
import type { Database } from "@/server/db";
import * as schema from "@/server/db/schema";
import { emptyStorefront, storefrontSchema } from "@/lib/storefront";
const context = vi.hoisted(() => ({
  db: null as Database | null,
  admin: true,
}));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));
vi.mock("@/server/config", () => ({
  config: {
    SHOP_NAME: "Test shop",
    COMWIT_STORAGE_PUBLIC_BASE_URL: "https://assets.invalid",
  },
}));
vi.mock("@/server/auth", () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error("Unauthorized");
    return { id: "admin" };
  },
}));
vi.mock("@/lib/utils", () => ({ createAction: (fn: unknown) => fn }));
vi.mock("@/server/commerce", async () => ({
  ...(await import("@/server/commerce/presenters")),
  commerceAction: (work: () => unknown) => work(),
}));
import { find as adminFind } from "@/services/admin/api/storefront/actions/find";
import { save as adminSave } from "@/services/admin/api/storefront/actions/save";
import { find as publicFind } from "@/services/app/api/storefront/actions/find";
import { findAll } from "@/server/repository/catalog";
let dir: string;
let client: Client;
let productId: string;
let categoryId: string;
const image = {
  url: "https://assets.invalid/products/shelf.webp",
  width: 1600,
  height: 800,
};
beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), "shop-content-test-"));
  client = createClient({ url: `file:${join(dir, "db.sqlite")}` });
  context.db = drizzle(client, { schema }) as unknown as Database;
  context.admin = true;
  await migrate(context.db, { migrationsFolder: "./migrations" });
  const now = new Date();
  productId = uuid();
  categoryId = uuid();
  await context.db.insert(schema.categories).values({
    id: categoryId,
    name: "Category",
    slug: "category",
    createdAt: now,
    updatedAt: now,
  });
  await context.db.insert(schema.products).values({
    id: productId,
    categoryId,
    name: "Product",
    slug: "product",
    status: "active",
    images: "[]",
    createdAt: now,
    updatedAt: now,
  });
  await context.db.insert(schema.mediaAssets).values({
    id: uuid(),
    storageKey: "products/shelf.webp",
    status: "ready",
    image: JSON.stringify(image),
    ownerId: "admin",
    createdAt: now,
    updatedAt: now,
  });
});
afterEach(() => {
  client.close();
  rmSync(dir, { recursive: true, force: true });
});
it("publishes administrator uploads, shelf order and ingredients from the persisted home document", async () => {
  const input = {
    shelf: {
      wide: { image, line: 76.5 },
      tall: { image, line: 78 },
      productIds: [productId],
    },
    ingredients: [
      { name: "판테놀", latin: "Panthenol", text: "한 줄 설명", image },
      { name: "병풀", latin: "", text: "" },
    ],
    collections: [{ title: "Selected", productIds: [productId] }],
  };
  await adminSave(input);
  expect(await adminFind()).toEqual(input);
  const home = await publicFind();
  expect(home.shelf).toMatchObject({
    wide: { image, line: 76.5 },
    products: [{ id: productId }],
  });
  expect(home.ingredients).toEqual(input.ingredients);
  expect(home.collections[0].products[0].id).toBe(productId);
  expect(home.categories[0].id).toBe(categoryId);
  await adminSave({ ...input, ingredients: input.ingredients.toReversed() });
  expect((await publicFind()).ingredients[0].name).toBe("병풀");
});
it("shows an empty shelf at first and takes unpublished products off the shelf and collections", async () => {
  expect((await publicFind()).shelf.products).toEqual([]);
  await adminSave({
    ...emptyStorefront(),
    shelf: { productIds: [productId] },
    collections: [{ title: "Selected", productIds: [productId] }],
  });
  await context
    .db!.update(schema.products)
    .set({ status: "draft" })
    .where(eq(schema.products.id, productId));
  expect(await publicFind()).toMatchObject({
    shelf: { products: [] },
    collections: [],
  });
  await adminSave(emptyStorefront());
  expect(await adminFind()).toEqual(emptyStorefront());
});
it("protects editing, validates the standing height and rejects an unverified upload without replacing saved content", async () => {
  context.admin = false;
  await expect(adminSave(emptyStorefront())).rejects.toThrow("Unauthorized");
  await expect(adminFind()).rejects.toThrow("Unauthorized");
  context.admin = true;
  for (const line of [0, 100, Number.NaN])
    expect(
      storefrontSchema.safeParse({
        ...emptyStorefront(),
        shelf: { cell: { image, line }, productIds: [] },
      }).success,
    ).toBe(false);
  const missing = {
    ...image,
    url: "https://assets.invalid/products/missing.webp",
  };
  for (const input of [
    { shelf: { tall: { image: missing, line: 78 }, productIds: [] } },
    { ingredients: [{ name: "병풀", latin: "", text: "", image: missing }] },
  ])
    await expect(
      adminSave({ ...emptyStorefront(), ...input }),
    ).rejects.toThrow();
  expect(await adminFind()).toEqual(emptyStorefront());
});
it("filters products by the selected real category on the server", async () => {
  expect(
    (
      await findAll(
        { search: "", status: "", categoryId },
        { page: 1, limit: 20 },
        true,
      )
    ).total,
  ).toBe(1);
  expect(
    (
      await findAll(
        { search: "", status: "", categoryId: uuid() },
        { page: 1, limit: 20 },
        true,
      )
    ).total,
  ).toBe(0);
});
