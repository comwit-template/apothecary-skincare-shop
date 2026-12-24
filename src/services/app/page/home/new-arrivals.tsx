"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_PRODUCTS } from "@/lib/shelf";
import { useCatalog } from "@/services/app/state/catalog";
import { storefrontText } from "@/lib/ui-text";
import { Cabinet } from "@/services/app/_components/cabinet";

// 읽는 상태: useCatalog list(.suspend — 목록·성분 화면과 같은 캐시). 홈에 다시 오면 캐시로 바로 그린다.
// 카드는 평범한 링크 — 상세는 detail 의 `seed` 가 이 캐시에서 항목을 찾아 바로 그린다.
const SHOWN = 8;

export function NewArrivals() {
  const catalog = useCatalog((state) => ({
    list: state.list.suspend(ALL_PRODUCTS),
    home: state.home.suspend(),
  }));
  const list = catalog.list;

  if (list.isError)
    return <p className="mt-4 text-body text-destructive">{list.error}</p>;
  // 선반에 이미 선 상품은 되풀이하지 않는다. 새로 등록한 상품은 선반에 세우기 전까지 여기에 나온다.
  const shelved = catalog.home.data?.shelf.products ?? [];
  const items = list.data.items
    .filter((product) => !shelved.some(({ id }) => id === product.id))
    .slice(0, SHOWN);
  if (items.length === 0) return null;

  return (
    <section className="shop-section">
      <h2>{storefrontText.newArrivals}</h2>
      <Cabinet products={items} />
      {list.data.total > items.length && (
        <Link href="/products" className="of-more">
          {list.data.total}개 모두 보기 <ArrowRight />
        </Link>
      )}
    </section>
  );
}
