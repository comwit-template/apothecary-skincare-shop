import type { StorefrontAPI } from "@/services/app/api/storefront";
import { mockApi } from "../runtime";
export const storefront = {
  find: mockApi<StorefrontAPI["find"]>((db) => {
    const productsOf = (ids: string[]) =>
      ids.flatMap((id) =>
        db.products.filter(
          (product) => product.id === id && product.status === "active",
        ),
      );
    // 이야기마다 일부만 채워도 열리게 한다.
    const { shelf, ingredients = [], collections = [] } = db.storefront;
    const { productIds = [], ...photos } = shelf ?? {};
    return {
      name: db.settings.name,
      categories: db.categories,
      shelf: { ...photos, products: productsOf(productIds) },
      ingredients,
      collections: collections
        .map(({ title, image, productIds }) => ({
          title,
          image,
          products: productsOf(productIds),
        }))
        .filter((section) => section.products.length > 0),
    };
  }),
} satisfies StorefrontAPI;
