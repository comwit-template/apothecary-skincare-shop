/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Ingredients from "@/services/app/page/ingredients";
import { sampleStore } from "../fixtures";

const last = sampleStore.storefront.ingredients.at(-1)!;
const meta = {
  id: "shop-ingredients",
  title: "쇼핑몰/성분",
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/ingredients", query: { name: last.name } },
    },
    apiMock: { data: sampleStore },
  },
  render: () => (
    <TopLevelLayout>
      <Ingredients />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Sample: Story = {
  name: "주소로 고른 성분",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("button", { name: new RegExp(last.name) }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText(last.text)).toBeVisible();
  },
};
export const Empty: Story = {
  name: "등록한 성분 없음",
  parameters: { apiMock: { mode: "empty" } },
};
