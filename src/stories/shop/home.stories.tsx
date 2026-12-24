/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Suspense } from "react";
import Home, {
  NewArrivals,
  NewArrivalsSkeleton,
} from "@/services/app/page/home";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import { product, sampleStore } from "../fixtures";
const meta = {
  title: "쇼핑몰/홈",
  parameters: { nextjs: { navigation: { pathname: "/" } } },
  render: () => (
    <TopLevelLayout>
      <Home
        newArrivals={
          <Suspense fallback={<NewArrivalsSkeleton />}>
            <NewArrivals />
          </Suspense>
        }
      />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Sample: Story = {
  name: "견본 상점",
  parameters: { apiMock: { data: sampleStore } },
};
export const ProductsOnly: Story = { name: "선반 없음 · 실제 상품" };
export const ManagedCollection: Story = {
  name: "관리자 진열",
  parameters: {
    apiMock: {
      data: {
        storefront: {
          collections: [
            { title: "관리자가 등록한 진열", productIds: [product.id] },
          ],
        },
      },
    },
  },
};
export const Empty: Story = {
  name: "등록 콘텐츠 없음",
  parameters: { apiMock: { mode: "empty" } },
};
export const Loading: Story = {
  name: "불러오는 중",
  parameters: { apiMock: { mode: "loading" } },
};

export const Fade: Story = {
  name: "선반에서 성분 고르기",
  parameters: { apiMock: { data: sampleStore } },
  play: async ({ canvasElement }) => {
    const shelf = await within(canvasElement).findByRole("region", {
      name: "선반",
    });
    const [{ name }] = sampleStore.storefront.ingredients;
    const button = within(shelf).getByRole("button", {
      name: new RegExp("^" + name),
    });
    await userEvent.click(button);
    const has = sampleStore.products.filter((item) =>
      item.detail.ingredients.some((i) => i.name === name),
    ).length;
    await expect(shelf.querySelectorAll("li:not([data-dim])")).toHaveLength(
      has,
    );
    // 한 번 더 누르면 모두 돌아온다.
    await userEvent.click(button);
    await expect(shelf.querySelectorAll("li[data-dim]")).toHaveLength(0);
  },
};
