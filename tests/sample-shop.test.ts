import { existsSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { productDetailSchema } from "@/lib/commerce";
import {
  sampleCart,
  sampleCatalog,
  sampleData,
  sampleOrders,
} from "@/lib/sample-shop";
import { holds, matchesFirst } from "@/lib/shelf";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import { samplePhotos } from "../scripts/seed/catalog";

vi.mock("@/server/repository", () => ({}));

function browser(blocked = false) {
  const saved = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem(key: string, value: string) {
      if (blocked) throw new Error("storage is blocked");
      saved.set(key, value);
    },
  };
  vi.stubGlobal("window", { localStorage });
  vi.stubGlobal("localStorage", localStorage);
}
beforeEach(() => browser());
afterEach(() => vi.unstubAllGlobals());

const { products, categories, home } = sampleData;

it("links every section, category and swatch to something that exists", async () => {
  for (const section of home.collections)
    expect(section.products.length).toBeGreaterThan(0);
  for (const category of categories)
    expect(products.some((p) => p.categoryId === category.id)).toBe(true);
  for (const product of products) {
    const values = product.skus.flatMap((sku) =>
      sku.options.map((option) => option.value),
    );
    for (const { value, image } of product.detail.swatches) {
      expect(values).toContain(value);
      if (image) expect(product.images.map((i) => i.url)).toContain(image);
    }
  }
  expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
});

it("has every picture file and stays inside the limits of the admin form", () => {
  for (const file of Object.values(samplePhotos()))
    expect(existsSync(file), file).toBe(true);
  const absolute = JSON.stringify(products.map((p) => p.detail)).replaceAll(
    '"/sample/',
    '"https://assets.invalid/',
  );
  for (const detail of JSON.parse(absolute))
    expect(productDetailSchema.parse(detail)).toEqual(detail);
});

it("ties every ingredient to bottles on the shelf and prints the first one on the label", () => {
  const names = home.ingredients.map(({ name }) => name);
  expect(new Set(names).size).toBe(names.length);
  for (const name of names)
    expect(
      home.shelf.products.some((product) => holds(product, name)),
      name,
    ).toBe(true);
  for (const { name, detail } of products) {
    expect(names, name).toContain(detail.ingredients[0]?.name);
    if (!detail.pack) continue;
    const { top, left, width, height } = detail.pack.label;
    expect(left + width, name).toBeLessThanOrEqual(100.1);
    expect(top + height, name).toBeLessThanOrEqual(100.1);
  }
});

it("brings bottles with the picked ingredient forward and keeps the rest in order", () => {
  const [{ name }] = home.ingredients;
  const sorted = matchesFirst(products, name);
  const has = products.filter((product) => holds(product, name));
  expect(sorted).toEqual([
    ...has,
    ...products.filter((product) => !has.includes(product)),
  ]);
  expect(matchesFirst(products, "")).toEqual(products);
});

it("does not use words that make cosmetics look like medicine", () => {
  const text = JSON.stringify(sampleData);
  for (const word of [
    "처방",
    "조제",
    "치료",
    "재생",
    "여드름",
    "아토피",
    "염증",
    "미백",
    "주름",
    "임상",
    "약국",
  ])
    expect(text.includes(word), word).toBe(false);
});

it("uses each photo at its written size", async () => {
  const images = [
    ...products.flatMap(({ images, detail }) => [
      ...images,
      ...(detail.pack ? [detail.pack.image] : []),
      ...detail.scenes.map((scene) => scene.image),
    ]),
    ...[home.shelf.wide, home.shelf.tall, home.shelf.cell].flatMap(
      (photo) => photo?.image ?? [],
    ),
    ...home.ingredients.flatMap((item) => item.image ?? []),
    ...home.collections.flatMap((section) => section.image ?? []),
  ];
  for (const { url, width, height } of images)
    expect(await sharp("public" + url).metadata(), url).toMatchObject({
      width,
      height,
    });
});

it("filters by category and searches names without spaces", async () => {
  const find = async (search: string, categoryId?: string) =>
    (
      await sampleCatalog.findAll(
        { search, categoryId, status: "" },
        { page: 1, limit: 50 },
      )
    ).items;
  const [first] = products;
  expect((await find(first.name.replaceAll(" ", ""))).map((p) => p.id)).toEqual(
    [first.id],
  );
  expect(await find("", first.categoryId!)).toEqual(
    products.filter((p) => p.categoryId === first.categoryId),
  );
  expect(await sampleCatalog.find("없는 상품")).toBeNull();
});

it.each([
  ["saved", false],
  ["blocked", true],
])(
  "keeps the cart and orders in the browser when storage is %s",
  async (_name, blocked) => {
    browser(blocked);
    await sampleCart.setQuantity(products[0].skus[0].id, 2);
    const cart = await sampleCart.find();
    expect(cart.items).toMatchObject([
      { productId: products[0].id, quantity: 2, purchasable: true },
    ]);
    expect(cart.total).toBe(cart.subtotal + cart.shippingFee);
    await expect(
      sampleCart.setQuantity(products[0].skus[0].id, 1000),
    ).rejects.toThrow(
      `최대 ${products[0].skus[0].available}개까지 담을 수 있습니다`,
    );

    const id = await sampleOrders.place();
    expect((await sampleCart.find()).items).toEqual([]);
    expect(await sampleOrders.find(id)).toMatchObject({
      total: cart.total,
      paymentLabel: "결제 없음",
      items: [{ name: products[0].name, quantity: 2 }],
    });
    await expect(sampleOrders.place()).rejects.toThrow("장바구니");
  },
);

it("shows the same setup message in the admin guide, README and AGENTS", () => {
  for (const file of ["README.md", "AGENTS.md"]) {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    const text = readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, "");
    expect(text, file).toContain(SETUP_PROMPT);
  }
  // 작업 화면의 입력칸에 그대로 들어간다. 채울 빈칸이 줄마다 하나씩 있어야 한다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
  const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":"));
  expect(blanks.length).toBeGreaterThanOrEqual(5);
  expect(blanks.length).toBeLessThanOrEqual(8);
});

it("keeps the 500ml cleanser total and sample payment status through checkout", async () => {
  const cleanser = products.find((item) => item.id === "gel-cleanser")!;
  expect(holds(cleanser, "글리세린")).toBe(true);
  const sku = cleanser.skus.find((item) => item.optionLabel === "500ml")!;
  await sampleCart.setQuantity(sku.id, 2);
  expect(await sampleCart.find()).toMatchObject({
    subtotal: 76000,
    shippingFee: 0,
  });
  await sampleCart.setQuantity(sku.id, 1);
  expect(await sampleCart.find()).toMatchObject({
    subtotal: 38000,
    shippingFee: 3000,
    total: 41000,
  });
  const id = await sampleOrders.place();
  expect(await sampleOrders.find(id)).toMatchObject({
    total: 41000,
    payment: null,
    shipment: null,
    paymentLabel: "결제 없음",
    fulfillmentLabel: "배송 없음",
    items: [{ optionLabel: "500ml", unitPrice: 38000, quantity: 1 }],
  });
});
