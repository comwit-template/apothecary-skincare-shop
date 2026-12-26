import Link from "next/link";
import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";

/** 가게 정보. 내용은 `src/lib/shop-info.ts` 에서 고친다. */
export function ShopFooter() {
  return (
    <footer className="shop-footer">
      <p className="of-latin" aria-hidden="true">
        {shopInfo.wordmark}
      </p>
      <nav aria-label="하단 메뉴">
        <Link href="/products">전체 상품</Link>
        <Link href="/ingredients">성분</Link>
        <Link href="/account/orders">주문 내역</Link>
      </nav>
      {sampleShop ? (
        <p>
          견본 주문은 이 브라우저에만 저장합니다. 실제 주문 접수, 결제, 배송은
          없습니다.
        </p>
      ) : (
        <>
          <p>
            <a href={`mailto:${shopInfo.email}`}>{shopInfo.email}</a>
            <br />
            {shopInfo.phone}
            {shopInfo.hours && (
              <>
                <br />
                {shopInfo.hours}
              </>
            )}
          </p>
          <p>
            {shopInfo.company} · 대표 {shopInfo.owner}
            <br />
            사업자등록번호 {shopInfo.businessNumber} · 통신판매업{" "}
            {shopInfo.mailOrderNumber}
            <br />
            {shopInfo.address}
          </p>
        </>
      )}
    </footer>
  );
}
