/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useEffect, useState } from "react";
import { expect, userEvent, within, waitFor } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Products from "@/services/app/page/products";
import { product, sampleStore } from "../fixtures";
import { catalog } from "../mocks/app-api/catalog";

const first = {
  id: "0195aa00-aaaa-7000-8000-000000000001",
  name: "상의",
  slug: "tops",
};
const second = {
  id: "0195aa00-aaaa-7000-8000-000000000002",
  name: "하의",
  slug: "bottoms",
};
const pants = {
  ...product,
  id: "0195aa00-aaaa-7000-8000-000000000003",
  name: "코튼 팬츠",
  slug: "cotton-pants",
  categoryId: second.id,
};
const data = {
  categories: [first, second],
  products: [{ ...product, categoryId: first.id }, pants],
};

// Feed the real list the next address when its category link is clicked.
function FilterRoute() {
  const [params, setParams] = useState(
    () => new URLSearchParams({ category: first.id, search: "코튼" }),
  );
  return (
    <TopLevelLayout>
      <div
        onClickCapture={(e) => {
          const link = (e.target as HTMLElement).closest<HTMLAnchorElement>(
            ".shop-filters a",
          );
          if (!link) return;
          e.preventDefault();
          setParams(new URL(link.href).searchParams);
        }}
      >
        <Products params={params} />
      </div>
    </TopLevelLayout>
  );
}
/** 성분은 주소를 바로 바꾸므로 스토리에서는 주소 바꾸기를 받아 다시 그린다. */
function IngredientRoute() {
  const [params, setParams] = useState(new URLSearchParams());
  useEffect(() => {
    const original = window.history.replaceState;
    window.history.replaceState = (_data, _title, url) =>
      setParams(new URL(String(url), window.location.origin).searchParams);
    return () => {
      window.history.replaceState = original;
    };
  }, []);
  return (
    <TopLevelLayout>
      <Products params={params} />
    </TopLevelLayout>
  );
}
/** 머리글에도 같은 카테고리가 있어 거르기 줄 안에서만 찾는다. */
const steps = async (canvasElement: HTMLElement) =>
  within(
    await within(canvasElement).findByRole("navigation", {
      name: "종류 거르기",
    }),
  );
const meta = {
  id: "shop-products",
  title: "쇼핑몰/상품 목록",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/products" } },
    apiMock: { data },
  },
  render: () => <FilterRoute />,
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Categories: Story = {
  name: "검색 조건을 유지한 카테고리 변경",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByText(product.name);
    const next = (await steps(canvasElement)).getByRole("link", {
      name: second.name,
    });
    await expect(next).toHaveAttribute(
      "href",
      "/products?category=" +
        second.id +
        "&search=" +
        encodeURIComponent("코튼"),
    );
    await userEvent.click(next);
    await expect(await canvas.findByText(pants.name)).toBeVisible();
    await expect(canvas.getByRole("heading", { name: /“코튼”/ })).toBeVisible();
    await expect(canvas.queryByText(product.name)).toBeNull();
  },
};
export const PendingCategory: Story = {
  name: "새 카테고리 응답 대기",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByText(product.name);
    catalog.findAll.mockImplementationOnce(() => new Promise(() => {}));
    const filter = await steps(canvasElement);
    await userEvent.click(filter.getByRole("link", { name: second.name }));
    await waitFor(() =>
      expect(filter.getByRole("link", { name: second.name })).toHaveAttribute(
        "aria-current",
        "true",
      ),
    );
    await expect(canvas.queryByText(product.name)).toBeNull();
    await expect(
      canvasElement.querySelector('.shop-product-grid[aria-busy="true"]'),
    ).toBeVisible();
  },
};
export const Ingredient: Story = {
  name: "성분을 고르면 나머지 병이 흐려짐",
  parameters: { apiMock: { data: sampleStore } },
  render: () => <IngredientRoute />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const { ingredients } = sampleStore.storefront;
    const [{ name }] = ingredients;
    const button = await canvas.findByRole("button", {
      name: new RegExp("^" + name),
    });
    await userEvent.click(button);
    await waitFor(() => expect(button).toHaveAttribute("aria-pressed", "true"));
    const has = sampleStore.products.filter((item) =>
      item.detail.ingredients.some((i) => i.name === name),
    );
    const grid = canvasElement.querySelector(".shop-product-grid")!;
    const bright = [...grid.querySelectorAll(".of-cell:not([data-dim])")];
    await expect(bright.map((cell) => cell.getAttribute("href"))).toEqual(
      has.map(({ id }) => `/products/${id}`),
    );
    await expect(grid.querySelectorAll(".of-cell[data-dim]")).toHaveLength(
      sampleStore.products.length - has.length,
    );
  },
};
