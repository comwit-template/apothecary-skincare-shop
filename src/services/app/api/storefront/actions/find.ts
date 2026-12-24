"use server";
import { createAction } from "@/lib/utils";
import {
  storefrontRepository,
  catalogRepository,
  CommerceError,
} from "@/server/repository";
import {
  storefrontSchema,
  emptyStorefront,
  type StorefrontView,
} from "@/lib/storefront";
import {
  commerceAction,
  presentCategory,
  presentProduct,
} from "@/server/commerce";
import { config } from "@/server/config";
async function _find(): Promise<StorefrontView> {
  return commerceAction(async () => {
    const raw = await storefrontRepository.find();
    const content = raw
      ? storefrontSchema.parse(JSON.parse(raw))
      : emptyStorefront();
    const productsOf = async (ids: string[]) =>
      (
        await Promise.all(
          [...new Set(ids)].map(async (id) => {
            try {
              return presentProduct(await catalogRepository.findById(id, true));
            } catch (error) {
              if (error instanceof CommerceError && error.code === "NOT_FOUND")
                return null;
              throw error;
            }
          }),
        )
      ).filter((product) => product !== null);
    const { productIds, ...photos } = content.shelf;
    const collections = await Promise.all(
      content.collections.map(async ({ title, image, productIds }) => ({
        title,
        image,
        products: await productsOf(productIds),
      })),
    );
    const categories = (await catalogRepository.findCategories()).map(
      presentCategory,
    );
    return {
      name: config.SHOP_NAME,
      shelf: { ...photos, products: await productsOf(productIds) },
      ingredients: content.ingredients,
      collections: collections.filter((section) => section.products.length > 0),
      categories,
    };
  });
}
export const find = createAction(_find);
