import {
  formatMoney,
  formatOptions,
  formatPriceRange,
  type CategoryView,
  type ProductView,
  type SkuOption,
} from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  categories as groups,
  detailNotice,
  ingredients,
  items,
  legalFacts,
  pictureSize,
  sections,
  shelf,
  type SampleItem,
} from "./items";

const STOCK = 20;
const address = (file: string) => `/sample/${file}`;
function picture(file: string): ImageAsset {
  const [width, height] = pictureSize(file);
  return { url: address(file), width, height };
}

const categories: CategoryView[] = groups.map(({ id, name, image }) => ({
  id,
  slug: id,
  name,
  image: image ? picture(image) : null,
}));

/** 옵션마다 값을 모두 곱한다. 옵션이 없으면 빈 조합 하나다. */
const combine = (options: SampleItem["options"] = []) =>
  options.reduce<SkuOption[][]>(
    (rows, { name, values }) =>
      rows.flatMap((row) => values.map((value) => [...row, { name, value }])),
    [[]],
  );

function packOf({
  image,
  size: [width, height],
  height: tall,
  label: [top, left, wide, high],
}: NonNullable<SampleItem["pack"]>) {
  return {
    image: { url: address(image), width, height },
    height: tall,
    label: { top, left, width: wide, height: high },
  };
}

const products: ProductView[] = items.map((item) => {
  const skus = combine(item.options).map((options, index) => {
    const key = options.map((option) => option.value).join("/");
    const price = item.prices?.[key] ?? item.price;
    const available = item.soldOut?.includes(key) ? 0 : STOCK;
    return {
      id: `${item.id}-${index + 1}`,
      code: `${item.id}-${index + 1}`,
      options,
      optionLabel: formatOptions(options),
      price,
      priceLabel: formatMoney(price),
      onHand: available,
      reserved: 0,
      available,
      active: true,
    };
  });
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.description,
    categoryId: item.category,
    status: "active",
    statusLabel: "판매 중",
    images: item.images.map(picture),
    detail: {
      label: item.label ?? "",
      number: item.number ?? "",
      ...(item.pack ? { pack: packOf(item.pack) } : {}),
      ingredients: (item.ingredients ?? []).map(([name, text]) => ({
        name,
        text,
      })),
      howto: item.howto ?? [],
      scenes: (item.scenes ?? []).map((scene) => ({
        ...scene,
        image: picture(scene.image),
      })),
      swatches: (item.swatches ?? []).map(({ image, ...swatch }) => ({
        ...swatch,
        ...(image ? { image: address(image) } : {}),
      })),
      facts: [...(item.facts ?? []), ...legalFacts].map(([name, value]) => ({
        name,
        value,
      })),
      table: item.table ?? { title: "", columns: [], rows: [] },
      notice: detailNotice,
    },
    skus,
    priceLabel: formatPriceRange(skus.map((sku) => sku.price)),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));

const home: StorefrontView = {
  name: shopInfo.name,
  categories,
  shelf: {
    wide: { ...shelf.wide, image: picture(shelf.wide.image) },
    tall: { ...shelf.tall, image: picture(shelf.tall.image) },
    cell: { ...shelf.cell, image: picture(shelf.cell.image) },
    products: shelf.items.flatMap((id) => productById.get(id) ?? []),
  },
  ingredients: ingredients.map(({ image, ...ingredient }) => ({
    ...ingredient,
    ...(image ? { image: picture(image) } : {}),
  })),
  collections: sections.map(({ title, image, items }) => ({
    title,
    ...(image ? { image: picture(image) } : {}),
    products: items.flatMap((id) => productById.get(id) ?? []),
  })),
};

/** 화면, 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter(
      (product) =>
        (!filter.categoryId || product.categoryId === filter.categoryId) &&
        compact(product.name + product.detail.label).includes(search),
    );
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
