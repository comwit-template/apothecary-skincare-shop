"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductView, SkuView } from "@/lib/commerce";
import { ALL_PRODUCTS } from "@/lib/shelf";
import { useHydrated } from "@/lib/use-hydrated";
import { Pack } from "@/services/app/_components/pack";
import { ShelfCell } from "@/services/app/_components/product-card";
import { useCatalog } from "@/services/app/state/catalog";

/**
 * 상세의 첫 사진. 선반에서 이 병 앞에 다가선 모습이고, 양옆 병이 흐리게 걸친다.
 * 용량을 바꾸면 라벨의 숫자가 바뀌고 큰 용량은 병도 조금 커진다.
 */
export function Stage({
  product,
  sku,
}: {
  product: ProductView;
  sku: SkuView | undefined;
}) {
  // 옆 병은 있으면 보여 주는 것이라 기다리지 않는다. 서버가 그린 첫 화면과 맞춘 다음에 세운다.
  const list = useCatalog((s) => s.list.load(ALL_PRODUCTS));
  const all = (useHydrated() && list.data?.items) || [];
  const at = all.findIndex(({ id }) => id === product.id);
  const beside =
    at < 0 || all.length < 3
      ? []
      : [all.at(at - 1)!, all[(at + 1) % all.length]];
  const size = Math.max(0, sku ? product.skus.indexOf(sku) : 0);
  return (
    <div
      className="of-stage"
      style={{ "--grow": 1 + Math.min(size, 3) * 0.07 } as CSSProperties}
    >
      <ShelfCell>
        <Pack product={product} volume={sku?.options[0]?.value} eager />
        {beside.map((other, index) => (
          <Link
            key={other.id}
            href={`/products/${other.id}`}
            aria-label={`${index ? "다음" : "이전"} 병, ${other.name}`}
            data-side={index ? "right" : "left"}
          >
            <Pack product={other} />
          </Link>
        ))}
      </ShelfCell>
    </div>
  );
}
