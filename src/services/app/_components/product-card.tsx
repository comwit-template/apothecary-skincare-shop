"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { useCatalog } from "@/services/app/state/catalog";
import { Pack } from "./pack";

/**
 * 선반 한 칸(목록·홈·성분 공용). 칸을 틈 없이 이어 놓으면 선반이 한 줄로 이어진다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({
  product,
  dim,
}: {
  product: ProductView;
  /** 고른 성분이 없는 병. 흐려지지만 눌러서 볼 수 있다. */
  dim?: boolean;
}) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="of-cell"
      data-dim={dim || undefined}
    >
      <ShelfCell>
        <Pack product={product} />
      </ShelfCell>
      <ProductCaption product={product} />
    </Link>
  );
}

/** 타일 벽과 선반의 한 칸. 병은 `line` 높이에 선다. */
export function ShelfCell({ children }: { children?: React.ReactNode }) {
  const cell = useCatalog((s) => s.home.suspend()).data?.shelf?.cell;
  return (
    <span
      className="of-cell-wall"
      style={{ "--line": cell?.line ?? 84 } as CSSProperties}
    >
      {cell && (
        <img
          className="of-cell-photo"
          src={cell.image.url}
          width={cell.image.width}
          height={cell.image.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
      <span className="of-stand">{children}</span>
    </span>
  );
}

/** 병 아래에 붙는 이름, 용량, 가격. */
export function ProductCaption({ product }: { product: ProductView }) {
  const [first] = product.skus;
  const soldOut = product.skus.every((sku) => !sku.active || !sku.available);
  return (
    <span className="of-caption">
      <b>{product.name}</b>
      <span>
        <span>{first?.options[0]?.value}</span>
        <span>
          {soldOut ? "품절" : (first?.priceLabel ?? product.priceLabel)}
        </span>
      </span>
    </span>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden className="of-cell">
      <Skeleton className="aspect-[3/4] w-full rounded-none" />
      <Skeleton className="mt-5 ml-4 h-4 w-1/2" />
      <Skeleton className="mt-2 ml-4 h-4 w-1/3" />
    </div>
  );
}
