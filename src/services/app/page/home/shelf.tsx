"use client";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { shopInfo } from "@/lib/shop-info";
import { holds } from "@/lib/shelf";
import type { ShelfPhoto, StorefrontView } from "@/lib/storefront";
import { IngredientPicker } from "@/services/app/_components/ingredient-picker";
import { Pack } from "@/services/app/_components/pack";
import { ProductCaption } from "@/services/app/_components/product-card";

/** 사진의 비율과 병이 서는 높이를 CSS 로 넘긴다. */
const geometry = (name: string, photo?: ShelfPhoto) =>
  photo && {
    [`--${name}-ratio`]: photo.image.height / photo.image.width,
    [`--${name}-line`]: photo.line / 100,
  };

/**
 * 첫 화면. 타일 벽의 선반 한 단이 배너이자 상품 목록이다. PC 는 일곱 개, 휴대폰은 세 개씩 서고 옆으로 넘긴다.
 * 성분을 고르면 그 성분이 든 병만 남고 나머지는 흐려진다.
 */
export function Shelf({
  shelf,
  ingredients,
}: Pick<StorefrontView, "shelf" | "ingredients">) {
  const rail = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState("");
  const [edge, setEdge] = useState<"start" | "middle" | "end">("start");
  const { wide, tall, products } = shelf;

  function scrollTo(left: number) {
    rail.current?.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function turn(direction: number) {
    const el = rail.current;
    if (el) scrollTo(el.scrollLeft + direction * el.clientWidth);
  }
  /** 보이는 단에 맞는 병이 하나도 없으면 있는 단으로 넘긴다. */
  function pick(name: string) {
    setPicked(name);
    const el = rail.current;
    const slot = el?.querySelector("li")?.offsetWidth;
    if (!name || !el || !slot) return;
    const from = Math.round(el.scrollLeft / slot);
    const shown = Math.round(el.clientWidth / slot);
    const found = products.flatMap((p, i) => (holds(p, name) ? [i] : []));
    if (!found.length || found.some((i) => i >= from && i < from + shown))
      return;
    scrollTo(Math.floor(found[0] / shown) * shown * slot);
  }

  return (
    <section
      aria-label="선반"
      className="of-shelf"
      style={
        {
          ...geometry("wide", wide),
          ...geometry("tall", tall),
        } as CSSProperties
      }
    >
      <div className="of-shelf-box">
        <div
          ref={rail}
          className="of-rail"
          onScroll={(event) => {
            const { scrollLeft, clientWidth, scrollWidth } =
              event.currentTarget;
            setEdge(
              scrollLeft < 8
                ? "start"
                : scrollLeft + clientWidth > scrollWidth - 8
                  ? "end"
                  : "middle",
            );
          }}
        >
          <div className="of-strip">
            {/* 벽 사진을 하나씩 뒤집어 이으면 타일 줄이 끊기지 않는다. */}
            {wide &&
              Array.from({ length: Math.ceil(products.length / 3) }, (_, i) => (
                <picture
                  key={i}
                  className="of-wall"
                  style={{ "--at": i } as CSSProperties}
                  data-flip={i % 2 ? true : undefined}
                >
                  {tall && (
                    <source
                      media="(max-width: 768px)"
                      srcSet={tall.image.url}
                      width={tall.image.width}
                      height={tall.image.height}
                    />
                  )}
                  <img
                    src={wide.image.url}
                    width={wide.image.width}
                    height={wide.image.height}
                    alt=""
                    fetchPriority={i ? undefined : "high"}
                  />
                </picture>
              ))}
            <ul>
              {products.map((product, index) => (
                <li
                  key={product.id}
                  data-dim={!holds(product, picked) || undefined}
                >
                  <Link href={`/products/${product.id}`}>
                    <Pack product={product} eager={index < 7} />
                    <ProductCaption product={product} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="of-sign">
          <h1 className="of-latin">{shopInfo.wordmark}</h1>
          {ingredients.length > 0 && (
            <IngredientPicker
              ingredients={ingredients}
              products={products}
              picked={picked}
              onPick={pick}
            />
          )}
        </div>
        <div className="of-turn">
          <Button
            variant="plain"
            size="none"
            aria-label="이전 선반"
            disabled={edge === "start"}
            onClick={() => turn(-1)}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="plain"
            size="none"
            aria-label="다음 선반"
            disabled={edge === "end"}
            onClick={() => turn(1)}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
