import type { ProductView, SkuView } from "@/lib/commerce";

/** 선반에 세울 때 쓰는 전체 상품. 목록, 성분, 상세 화면이 같은 캐시를 쓴다. */
export const ALL_PRODUCTS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

/** 가장 작은 용량부터, 지금 살 수 있는 것을 고른다. */
export const buyableSku = (product: ProductView): SkuView | undefined =>
  product.skus.find((sku) => sku.active && sku.available > 0);

/** 이 성분이 주요 성분에 들어 있는지. 성분을 고르지 않았으면 모두 맞는다. */
export const holds = (product: ProductView, ingredient: string) =>
  !ingredient ||
  product.detail.ingredients.some(({ name }) => name === ingredient);

/** 맞는 병을 앞에 세운다. 나머지는 흐려진 채 뒤에 남는다. */
export const matchesFirst = (products: ProductView[], ingredient: string) =>
  products.toSorted(
    (a, b) => Number(holds(b, ingredient)) - Number(holds(a, ingredient)),
  );

export const ingredientHref = (name: string) =>
  `/ingredients?${new URLSearchParams({ name })}`;

/** 서버를 기다리지 않고 바로 바꾼다. 주소는 그대로 공유할 수 있다. */
export const replaceUrl = (href: string) =>
  window.history.replaceState(null, "", href);
