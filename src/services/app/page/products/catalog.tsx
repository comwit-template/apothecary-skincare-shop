"use client";

import Link from "next/link";
import { Suspense } from "react";
import { X } from "lucide-react";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";
import { ProductList } from "./product-list";
import { ProductListSkeleton } from "./skeleton";

export function Catalog({ params }: { params: URLSearchParams }) {
  const home = useCatalog((s) => s.home.suspend());
  if (home.isError) return <p role="alert">{home.error}</p>;
  const { categories = [] } = home.data ?? {};
  const categoryId = params.get("category") ?? "";
  const search = params.get("search") ?? "";
  const selected = categories.find((c) => c.id === categoryId);

  function hrefFor(key: "category" | "search", value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    return next.size ? "/products?" + next.toString() : "/products";
  }
  const link = (value: string, label: string) => (
    <li key={value}>
      <Link
        scroll={false}
        href={hrefFor("category", value)}
        aria-current={categoryId === value ? "true" : undefined}
      >
        {label}
      </Link>
    </li>
  );
  // 성분을 바꾸는 동안에는 목록을 새로 부르지 않는다. 흐려지는 병만 달라진다.
  const query = new URLSearchParams(params);
  query.delete("ingredient");

  return (
    <>
      <h1 className="shop-page-title">
        {search ? `“${search}”` : (selected?.name ?? text.allProducts)}
        {search && (
          <Link href={hrefFor("search", "")} aria-label="검색 지우기">
            <X />
          </Link>
        )}
      </h1>
      {categories.length > 0 && (
        <nav aria-label="종류 거르기" className="shop-filters">
          <ul>
            {link("", text.allCategories)}
            {categories.map((c) => link(c.id, c.name))}
          </ul>
        </nav>
      )}
      {categoryId && !selected ? (
        <EmptyState title={text.empty} />
      ) : (
        <Suspense key={"list?" + query} fallback={<ProductListSkeleton />}>
          <ProductList params={params} />
        </Suspense>
      )}
    </>
  );
}
