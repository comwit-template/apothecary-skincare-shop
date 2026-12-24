"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { IngredientIndex } from "./ingredient-index";

export default function Ingredients() {
  return (
    <AppScreen>
      <main className="of-index">
        <Suspense
          fallback={
            <div className="shop-loading" role="status">
              성분을 불러오는 중…
            </div>
          }
        >
          <IngredientIndex />
        </Suspense>
      </main>
      <ShopFooter />
    </AppScreen>
  );
}
