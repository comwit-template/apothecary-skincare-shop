import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import type { StorefrontView } from "@/lib/storefront";
const state = vi.hoisted(() => ({ home: null as StorefrontView | null }));
vi.mock("@/services/app/state/catalog", () => ({
  useCatalog: (select: (state: unknown) => unknown) => {
    const query = () => ({ data: state.home });
    return select({ home: { suspend: query, load: query } });
  },
}));
import { product } from "@/stories/fixtures";
import { HomeContent } from "@/services/app/page/home/content";
it("puts the administrator's shelf before the other shopping content and leaves it out when nothing stands on it", () => {
  const image = { url: "/test-wall.webp", width: 1600, height: 900 };
  state.home = {
    name: "Shop",
    shelf: { wide: { image, line: 76 }, products: [product] },
    ingredients: [{ name: "Registered ingredient", latin: "", text: "" }],
    collections: [],
    categories: [
      {
        id: "category",
        name: "Registered category",
        slug: "category",
        image: null,
      },
    ],
  };
  const render = () =>
    renderToStaticMarkup(
      createElement(HomeContent, {
        newArrivals: createElement(
          "section",
          { "data-testid": "products" },
          "Products",
        ),
      }),
    );
  const html = render();
  expect(html.indexOf('aria-label="선반"')).toBeLessThan(
    html.indexOf('aria-label="상품 카테고리"'),
  );
  expect(html).toContain('src="/test-wall.webp"');
  expect(html).toContain(`href="/products/${product.id}"`);
  expect(html).toContain("Registered ingredient");
  state.home.shelf = { products: [] };
  const empty = render();
  expect(empty).not.toContain("of-shelf");
  expect(empty).not.toContain("<img");
  expect(empty).toContain('data-testid="products"');
});
