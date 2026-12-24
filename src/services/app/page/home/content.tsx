"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { ingredientHref } from "@/lib/shelf";
import type { StorefrontView } from "@/lib/storefront";
import { useCatalog } from "@/services/app/state/catalog";
import { Cabinet } from "@/services/app/_components/cabinet";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { Shelf } from "./shelf";

export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const { shelf, ingredients, collections, categories } = home;
  const pictured = ingredients.filter(({ image }) => image);
  return (
    <main className="shop-home">
      {shelf.products.length > 0 && (
        <Shelf shelf={shelf} ingredients={ingredients} />
      )}
      {categories.length > 0 && (
        <nav aria-label="상품 카테고리" className="shop-categories">
          <Link href="/products">전체</Link>
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              {category.image && (
                <img
                  src={category.image.thumb ?? category.image.url}
                  width={category.image.width}
                  height={category.image.height}
                  alt=""
                />
              )}
              {category.name}
            </Link>
          ))}
        </nav>
      )}
      {collections.slice(0, 1).map(section)}
      {pictured.length > 0 && (
        <section className="of-raw" aria-labelledby="of-raw-title">
          <h2 id="of-raw-title">병에 담은 것</h2>
          <ul>
            {pictured.map(({ name, latin, image }) => (
              <li key={name}>
                <Link href={ingredientHref(name)}>
                  <img
                    src={image!.thumb ?? image!.url}
                    width={image!.width}
                    height={image!.height}
                    alt=""
                    loading="lazy"
                  />
                  <span className="of-latin" aria-hidden="true">
                    {latin}
                  </span>
                  <span>{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {collections.slice(1).map(section)}
      {newArrivals}
      <ShopFooter />
    </main>
  );
}

function section(
  { title, image, products }: StorefrontView["collections"][number],
  index: number,
) {
  return (
    <section
      key={title + index}
      className="of-collection"
      data-photo={image ? true : undefined}
    >
      {image && (
        <img
          src={image.url}
          width={image.width}
          height={image.height}
          alt=""
          loading="lazy"
        />
      )}
      <div>
        <h2>{title}</h2>
        <Cabinet products={products} />
      </div>
    </section>
  );
}
