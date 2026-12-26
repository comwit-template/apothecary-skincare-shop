/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "올드포뮬러",
  /** 첫 화면, 머리글, 하단, 병의 라벨에 글자 그대로 나오는 로고. 영어는 가는 고전 세리프로 나온다. */
  wordmark: "Old Formula",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "판테놀, 글리세린 등 주요 성분으로 스킨케어 제품을 찾고 용량별 가격을 비교하세요.",
  company: "올드포뮬러",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "가게 주소",
  /** 하단에 나온다. 비우면 나오지 않는다. */
  hours: "평일 10:00–17:00",
  /** 배송 안내. 상품 상세의 구매 버튼 아래에 나온다. 비우면 나오지 않는다. */
  delivery: "",
  phone: "010-0000-0000",
  email: "hello@example.com",
} as const;

export const sampleShipping = { fee: 3000, freeFrom: 50000 } as const;
