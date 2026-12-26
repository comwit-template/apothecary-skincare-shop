"use client";
import { Button } from "@/lib/components/ui/button";
import { ALL_PRODUCTS, holds, ingredientHref, replaceUrl } from "@/lib/shelf";
import { storefrontText as text } from "@/lib/ui-text";
import { usePageParams } from "@/lib/use-page-params";
import { Cabinet } from "@/services/app/_components/cabinet";
import { useCatalog } from "@/services/app/state/catalog";

/** 성분 이름을 고르면 원료 사진과 한 줄 설명, 그 성분이 든 병이 바뀐다. */
export function IngredientIndex() {
  const params = usePageParams("/ingredients");
  const { home, list } = useCatalog((s) => ({
    home: s.home.suspend(),
    list: s.list.suspend(ALL_PRODUCTS),
  }));
  const ingredients = home.data?.ingredients ?? [];
  const chosen =
    ingredients.find(({ name }) => name === params.get("name")) ??
    ingredients[0];
  if (!chosen)
    return (
      <>
        <h1 className="shop-page-title">{text.pages.ingredients}</h1>
        <p className="shop-empty">{text.empty}</p>
      </>
    );
  const products = list.data.items.filter((p) => holds(p, chosen.name));
  return (
    <>
      <div className="of-index-head">
        <h1>{text.pages.ingredients}</h1>
        <div role="group" aria-label="성분 고르기" className="of-index-names">
          {ingredients.map(({ name, latin }) => (
            <Button
              key={name}
              variant="plain"
              size="none"
              aria-pressed={name === chosen.name}
              onClick={() => replaceUrl(ingredientHref(name))}
            >
              <span className="of-latin">{latin || name}</span>
              {latin && <small>{name}</small>}
            </Button>
          ))}
        </div>
        <figure key={chosen.name} aria-live="polite">
          {chosen.image && (
            <img
              src={chosen.image.url}
              width={chosen.image.width}
              height={chosen.image.height}
              alt={`${chosen.name} 원료`}
            />
          )}
          <figcaption>
            <b>{chosen.name}</b>
            {chosen.text}
          </figcaption>
        </figure>
      </div>
      <section aria-labelledby="of-index-products">
        <h2 id="of-index-products">
          {chosen.name} 함유 제품 {products.length}개
        </h2>
        {products.length > 0 ? (
          <Cabinet products={products} />
        ) : (
          <p className="shop-empty">{text.empty}</p>
        )}
      </section>
    </>
  );
}
