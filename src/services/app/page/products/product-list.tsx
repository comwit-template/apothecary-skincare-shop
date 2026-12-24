"use client";

import Link from "next/link";
import { Button } from "@/lib/components/ui/button";
import { useCatalog } from "@/services/app/state/catalog";
import { replaceUrl } from "@/lib/shelf";
import { IngredientPicker } from "@/services/app/_components/ingredient-picker";
import { storefrontText } from "@/lib/ui-text";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { Pager } from "@/lib/components/ui/pager";
import { Cabinet } from "@/services/app/_components/cabinet";

/** 선반 스물한 줄까지 한 화면에 세운다. 고른 성분이 다른 쪽에 숨지 않게 넉넉히 둔다. */
const PAGE = 84;

// 이 목록이 받은 URL 조건을 사용한다. 상세로 전환하는 중에도 목록의 조건은 바뀌지 않는다.
export function ProductList({ params }: { params: URLSearchParams }) {
  const categoryId = params.get("category") || undefined;
  const search = (params.get("search") ?? "").trim().slice(0, 120);
  const raw = Number(params.get("page"));
  const page = Number.isInteger(raw) && raw > 0 && raw <= 100_000 ? raw : 1;
  const catalog = useCatalog((state) => ({
    list: state.list.suspend({
      filter: { ...state.filter, categoryId, search },
      pageable: { page, limit: PAGE },
    }),
    actions: state.actions,
  }));
  const ingredients =
    useCatalog((state) => state.home.suspend()).data?.ingredients ?? [];
  const list = catalog.list;
  const asked = params.get("ingredient") ?? "";
  const picked = ingredients.some(({ name }) => name === asked) ? asked : "";

  if (list.isError)
    return <p className="mt-8 text-body text-destructive">{list.error}</p>;
  if (list.data.items.length === 0)
    return (
      <EmptyState
        className="mt-8"
        title={storefrontText.empty}
        action={
          <Button asChild variant="outline">
            <Link href="/products">전체 상품 보기</Link>
          </Button>
        }
      />
    );

  function pick(name: string) {
    const next = new URLSearchParams(params);
    if (name) next.set("ingredient", name);
    else next.delete("ingredient");
    replaceUrl(next.size ? `/products?${next}` : "/products");
  }

  return (
    <>
      {ingredients.length > 0 && (
        <IngredientPicker
          ingredients={ingredients}
          products={list.data.items}
          picked={picked}
          onPick={pick}
        />
      )}
      <Cabinet
        products={list.data.items}
        picked={picked}
        busy={list.isFetching}
      />
      <Pager
        className="mt-10"
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(page) =>
          catalog.actions.navigatePage(page, params.toString())
        }
      />
    </>
  );
}
