import { buildMetadata } from "@/lib/seo";
import Ingredients from "@/services/app/page/ingredients";

export const metadata = buildMetadata({
  title: "성분",
  description:
    "판테놀, 나이아신아마이드, 병풀, 스쿠알란, 세라마이드, 글리세린이 무엇인지 보고 그 성분이 든 병을 골라 보세요.",
  path: "/ingredients",
});

export default function Page() {
  return <Ingredients />;
}
