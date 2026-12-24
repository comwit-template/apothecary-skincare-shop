"use client";
import type { ProductView } from "@/lib/commerce";
import { holds, matchesFirst } from "@/lib/shelf";
import { ProductCard, ShelfCell } from "./product-card";

/** 틈 없이 이어진 선반. 상품이 줄을 다 채우지 못하면 빈 선반을 이어 붙인다. */
export function Cabinet({
  products,
  picked = "",
  busy,
}: {
  products: ProductView[];
  /** 고른 성분. 맞는 병이 앞에 서고 나머지는 흐려진다. */
  picked?: string;
  busy?: boolean;
}) {
  const count = products.length;
  return (
    <ul aria-busy={busy} className="shop-product-grid">
      {matchesFirst(products, picked).map((product) => (
        <li key={product.id}>
          <ProductCard product={product} dim={!holds(product, picked)} />
        </li>
      ))}
      {Array.from({ length: (4 - (count % 4)) % 4 }, (_, index) => (
        // 두 칸짜리 화면에서는 홀수일 때 하나만 필요하다.
        <li
          key={index}
          role="presentation"
          data-wide={index >= count % 2 || undefined}
        >
          <ShelfCell />
        </li>
      ))}
    </ul>
  );
}
