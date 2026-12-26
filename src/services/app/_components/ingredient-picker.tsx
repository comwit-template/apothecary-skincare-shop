"use client";
import { useEffect, useRef } from "react";
import { Button } from "@/lib/components/ui/button";
import type { ProductView } from "@/lib/commerce";
import { holds } from "@/lib/shelf";
import type { StorefrontView } from "@/lib/storefront";

/** 성분을 고르는 줄. 고른 성분을 한 번 더 누르면 풀린다. */
export function IngredientPicker({
  ingredients,
  products,
  picked,
  onPick,
}: {
  ingredients: StorefrontView["ingredients"];
  products: ProductView[];
  picked: string;
  onPick(name: string): void;
}) {
  const row = useRef<HTMLDivElement>(null);
  // 좁은 화면에서는 고른 성분이 줄의 가운데로 온다.
  useEffect(() => {
    const el = row.current;
    const on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && on)
      el.scrollTo({
        left:
          on.offsetLeft - el.offsetLeft - (el.clientWidth - on.offsetWidth) / 2,
        behavior: "smooth",
      });
  }, [picked]);
  const chosen = ingredients.find(({ name }) => name === picked);
  return (
    <div className="of-picker">
      <p id="of-picker-title">성분으로 찾기</p>
      <div ref={row} role="group" aria-labelledby="of-picker-title">
        {ingredients.map(({ name }) => (
          <Button
            key={name}
            variant="plain"
            size="none"
            aria-pressed={name === picked}
            onClick={() => onPick(name === picked ? "" : name)}
          >
            {name}
            <small>{products.filter((p) => holds(p, name)).length}개</small>
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="of-picker-note">
        {chosen?.text ?? "선택한 성분을 함유한 제품만 선명하게 보입니다."}
      </p>
    </div>
  );
}
