"use client";
import type { CSSProperties } from "react";
import type { ProductView } from "@/lib/commerce";
import { shopInfo } from "@/lib/shop-info";
import { useCatalog } from "@/services/app/state/catalog";

/**
 * 선반에 선 병 하나. 바닥이 이 요소의 아래 끝이다. 크기는 부모의 `--unit`(키가 100인 병의 높이)에서 나온다.
 * 라벨 글자는 사진에 없고 여기서 얹는다. 병 사진이 없으면 첫 번째 상품 사진을 세운다.
 */
export function Pack({
  product,
  volume = product.skus[0]?.options[0]?.value,
  eager,
}: {
  product: ProductView;
  /** 라벨 아래에 적는 용량. */
  volume?: string;
  eager?: boolean;
}) {
  const ingredients =
    useCatalog((s) => s.home.suspend()).data?.ingredients ?? [];
  const { pack, label, number } = product.detail;
  const image = pack?.image ?? product.images[0];
  if (!image) return <span className="of-pack" aria-hidden="true" />;
  const main = product.detail.ingredients[0]?.name;
  const latin = ingredients.find(({ name }) => name === main)?.latin;
  return (
    <span
      className="of-pack"
      aria-hidden="true"
      data-plain={pack ? undefined : true}
      style={
        {
          "--tall": pack?.height ?? 80,
          aspectRatio: `${image.width} / ${image.height}`,
        } as CSSProperties
      }
    >
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {pack && (
        <span
          className="of-label"
          style={{
            top: `${pack.label.top}%`,
            left: `${pack.label.left}%`,
            width: `${pack.label.width}%`,
            height: `${pack.label.height}%`,
          }}
        >
          <span>
            <small>{shopInfo.wordmark}</small>
            <b>{label || product.name}</b>
            <small>
              {latin}
              <i>
                {[number && `No.${number}`, volume].filter(Boolean).join("  ")}
              </i>
            </small>
          </span>
        </span>
      )}
    </span>
  );
}
