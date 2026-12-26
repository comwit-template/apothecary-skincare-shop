/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 * 병은 바탕을 지운 `pack-{id}.webp` 하나로 선반, 목록, 상세에 선다. 라벨 글자는 화면이 `label`, `number`, 첫 번째 성분, 용량으로 얹는다.
 */
type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  /** 라벨에 큰 글씨로 나오는 영어 이름. */
  label?: string;
  /** 라벨에 나오는 번호. */
  number?: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  /** 선반에 세우는 병. `size` 는 사진의 가로와 세로, `height` 는 선반에서의 키(가장 큰 병이 100). */
  pack?: {
    image: string;
    size: [width: number, height: number];
    height: number;
    /** 라벨 자리. 병 사진에 대한 위, 왼쪽, 너비, 높이(%). */
    label: [top: number, left: number, width: number, height: number];
  };
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 옵션 조합마다 값이 다를 때. 값을 `/` 로 잇고, 싼 것부터 적는다. */
  prices?: Record<string, number>;
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진. */
  swatches?: { value: string; color?: string; image?: string }[];
  /** 주요 성분. 이름이 아래 `ingredients` 와 같으면 성분으로 찾기에 나온다. 첫 번째 것이 라벨에 적힌다. */
  ingredients?: [name: string, text: string][];
  howto?: string[];
  scenes?: { image: string; title: string; text: string }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
};

/** 견본 사진의 크기. 종류는 파일 이름의 앞으로 안다. */
export function pictureSize(file: string): [width: number, height: number] {
  if (file.startsWith("wall-wide")) return [1920, 1080];
  if (file.startsWith("wall-tall")) return [1080, 1620];
  if (file.startsWith("wall-cell")) return [1080, 1440];
  if (file.startsWith("raw") || file.startsWith("texture")) return [1000, 1000];
  if (file.startsWith("scene")) return [1120, 1400];
  return [750, 1000];
}

export const categories: { id: string; name: string; image?: string }[] = [
  { id: "cleanser", name: "클렌저" },
  { id: "toner", name: "토너와 미스트" },
  { id: "serum", name: "세럼과 오일" },
  { id: "cream", name: "로션과 크림" },
  { id: "balm", name: "핸드와 밤" },
];

/** 성분으로 찾기. 여기 순서대로 첫 화면과 성분 화면에 나온다. 무엇인지만 적고 효능은 적지 않는다. */
export const ingredients: {
  name: string;
  latin: string;
  text: string;
  image?: string;
}[] = [
  {
    name: "판테놀",
    latin: "Panthenol",
    text: "수분을 끌어당기는 맑고 점도 높은 액체입니다.",
    image: "raw-panthenol.webp",
  },
  {
    name: "나이아신아마이드",
    latin: "Niacinamide",
    text: "물에 잘 녹는 흰색 분말로, 비타민 B3의 일종입니다.",
    image: "raw-niacinamide.webp",
  },
  {
    name: "병풀",
    latin: "Centella",
    text: "습지에서 자라는 풀로, 잎과 줄기를 원료로 씁니다.",
    image: "raw-centella.webp",
  },
  {
    name: "스쿠알란",
    latin: "Squalane",
    text: "올리브에서 얻은 맑은 오일로, 가볍고 끈적임이 적습니다.",
    image: "raw-squalane.webp",
  },
  {
    name: "세라마이드",
    latin: "Ceramide",
    text: "피부 각질층에도 있는 지질의 일종입니다.",
    image: "raw-ceramide.webp",
  },
  {
    name: "글리세린",
    latin: "Glycerin",
    text: "식물성 기름에서 얻은 투명한 액체로, 수분을 끌어당깁니다.",
    image: "raw-glycerin.webp",
  },
];

const TEXTURES = {
  gel: "texture-gel.webp",
  oil: "texture-oil.webp",
  water: "texture-water.webp",
  serum: "texture-serum.webp",
  milk: "texture-milk.webp",
  cream: "texture-cream.webp",
  foam: "texture-foam.webp",
  balm: "texture-balm.webp",
};
const sizes = (prices: Record<string, number>) => ({
  price: Object.values(prices)[0],
  options: [{ name: "용량", values: Object.keys(prices) }],
  prices,
});
const bottle = (
  id: string,
  size: [number, number],
  height: number,
  label: [number, number, number, number],
) => ({
  id,
  images: [`${id}.webp`],
  pack: { image: `pack-${id}.webp`, size, height, label },
});

/** 여기 순서가 상품 목록의 순서다. */
export const items: SampleItem[] = [
  {
    ...bottle("toner", [221, 903], 98, [29.1, 0, 100, 52.6]),
    number: "03",
    label: "Toner",
    name: "판테놀 토너",
    category: "toner",
    ...sizes({ "200ml": 24000, "400ml": 39000 }),
    description:
      "세안 직후에 쓰는 묽은 토너입니다. 건조한 날에는 한 번 더 덧바르세요.",
    ingredients: [
      ["판테놀", "수분을 끌어당기는 맑고 점도 높은 액체입니다."],
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
    ],
    howto: [
      "세안 후 물기가 마르기 전에 토너를 손바닥에 덜어 주세요.",
      "볼, 이마, 턱 순서로 가볍게 눌러 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "물처럼 묽은 제형",
        text: "끈적임이 적어 여러 번 덧바르기 좋습니다.",
      },
    ],
  },
  {
    ...bottle("niacinamide-serum", [166, 571], 60, [42.4, 0, 100, 44.3]),
    number: "06",
    label: "Serum",
    name: "나이아신아마이드 세럼",
    category: "serum",
    ...sizes({ "30ml": 34000, "50ml": 49000 }),
    description:
      "토너 다음에 쓰는 투명한 세럼입니다. 세 방울을 펴 바른 뒤 크림으로 마무리하세요.",
    ingredients: [
      ["나이아신아마이드", "물에 잘 녹는 비타민 B3의 일종입니다."],
      ["판테놀", "수분을 끌어당기는 맑고 점도 높은 액체입니다."],
    ],
    howto: [
      "토너가 마르면 스포이트로 세 방울을 손바닥에 떨어뜨립니다.",
      "양손에 고루 펴서 얼굴에 가볍게 눌러 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.serum,
        title: "점도 있는 세럼",
        text: "손에 덜었을 때 바로 흘러내리지 않습니다.",
      },
    ],
  },
  {
    ...bottle("gel-cleanser", [406, 866], 95, [44.6, 0, 100, 42.5]),
    number: "01",
    label: "Gel Cleanser",
    name: "글리세린 젤 클렌저",
    category: "cleanser",
    ...sizes({ "300ml": 26000, "500ml": 38000 }),
    description:
      "아침저녁 세안에 쓰는 투명한 젤입니다. 젖은 손에 두 번 펌핑해 거품을 내세요.",
    ingredients: [
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
      ["판테놀", "수분을 끌어당기는 맑고 점도 높은 액체입니다."],
    ],
    howto: [
      "젖은 손에 클렌저를 두 번 펌핑합니다.",
      "물을 조금 섞어 거품을 낸 뒤 얼굴에 원을 그리듯 문지릅니다.",
      "미지근한 물로 충분히 헹굽니다.",
    ],
    scenes: [
      {
        image: TEXTURES.gel,
        title: "물에 잘 풀리는 젤",
        text: "물을 섞어 문지르면 젤이 묽어집니다.",
      },
      {
        image: TEXTURES.foam,
        title: "잔거품",
        text: "거품망 없이 손으로 비벼도 고운 거품이 납니다.",
      },
    ],
  },
  {
    ...bottle("panthenol-cream", [635, 660], 50, [32.6, 0, 100, 50.6]),
    number: "09",
    label: "Cream",
    name: "판테놀 크림",
    category: "cream",
    ...sizes({ "50ml": 32000, "100ml": 54000 }),
    description:
      "스킨케어 마지막 단계에 바르는 되직한 크림입니다. 건조한 볼과 입가부터 발라 주세요.",
    ingredients: [
      ["판테놀", "수분을 끌어당기는 맑고 점도 높은 액체입니다."],
      ["스쿠알란", "끈적임이 적고 가벼운 오일입니다."],
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
    ],
    howto: [
      "손등에 콩알만큼 덜어 손끝으로 녹입니다.",
      "볼과 입가부터 가볍게 눌러 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "체온에 녹는 크림",
        text: "손끝으로 문지르면 부드럽게 풀리고 끈적임이 적습니다.",
      },
      {
        image: "scene-night.webp",
        title: "손등에도 쓰는 크림",
        text: "얼굴에 바르고 남은 크림은 손등에 펴 바르세요.",
      },
    ],
  },
  {
    ...bottle("centella-water", [316, 683], 72, [37.2, 0, 100, 48.2]),
    number: "04",
    label: "Centella Water",
    name: "병풀 에센스 워터",
    category: "toner",
    ...sizes({ "250ml": 28000 }),
    description:
      "병풀 잎과 줄기를 우린 물로 만든 에센스입니다. 화장솜에 적셔 볼에 올릴 때는 3분을 넘기지 마세요.",
    ingredients: [
      ["병풀", "병풀을 우린 물을 사용했습니다."],
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
    ],
    howto: [
      "손바닥에 동전 크기만큼 덜어 얼굴에 눌러 바릅니다.",
      "화장솜에 적셔 쓸 때는 볼에 올리고 3분 안에 떼어 냅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "산뜻한 워터 타입",
        text: "묽어서 여러 번 덧바르기 좋습니다.",
      },
    ],
  },
  {
    ...bottle("squalane-oil", [296, 504], 54, [56.3, 0, 100, 32.1]),
    number: "07",
    label: "Face Oil",
    name: "스쿠알란 페이스 오일",
    category: "serum",
    ...sizes({ "30ml": 36000 }),
    description:
      "향이 은은한 페이스 오일입니다. 크림에 한 방울 섞거나 크림을 바른 뒤 얇게 덧바르세요.",
    ingredients: [
      ["스쿠알란", "끈적임이 적고 가벼운 오일입니다."],
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
    ],
    howto: [
      "한두 방울을 손바닥에 떨어뜨려 양손으로 비빕니다.",
      "크림을 바른 얼굴에 손바닥을 가볍게 눌러 줍니다.",
    ],
    scenes: [
      {
        image: TEXTURES.oil,
        title: "가벼운 오일",
        text: "얼굴 전체에 얇게 바를 때는 한두 방울을 씁니다.",
      },
    ],
  },
  {
    ...bottle("ceramide-lotion", [306, 732], 82, [43.6, 5, 95, 44]),
    number: "08",
    label: "Lotion",
    name: "세라마이드 로션",
    category: "cream",
    ...sizes({ "200ml": 29000, "400ml": 46000 }),
    description:
      "얼굴과 몸에 함께 쓰는 묽은 로션입니다. 씻은 뒤 얼굴에는 얇게, 팔다리에는 넓게 펴 바르세요.",
    ingredients: [
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
    ],
    howto: [
      "손바닥에 두 번 펌핑합니다.",
      "팔과 다리에는 길게 펴 바르고 얼굴에는 얇게 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.milk,
        title: "묽은 로션",
        text: "넓은 부위에도 빠르게 펴 바를 수 있습니다.",
      },
    ],
  },
  {
    ...bottle("cleansing-oil", [284, 890], 100, [33.1, 16.9, 82.4, 55.5]),
    number: "02",
    label: "Cleansing Oil",
    name: "스쿠알란 클렌징 오일",
    category: "cleanser",
    ...sizes({ "200ml": 28000 }),
    description:
      "메이크업을 지울 때 마른 얼굴에 먼저 쓰는 오일입니다. 물을 섞어 우윳빛이 나면 헹구세요.",
    ingredients: [
      ["스쿠알란", "끈적임이 적고 가벼운 오일입니다."],
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
    ],
    howto: [
      "마른 손에 두세 번 펌핑한 뒤 마른 얼굴에 문지릅니다.",
      "물을 조금 묻혀 우윳빛이 나면 헹굽니다.",
      "젤 클렌저로 한 번 더 세안합니다.",
    ],
    scenes: [
      {
        image: TEXTURES.oil,
        title: "가벼운 오일",
        text: "마른 피부 위에서도 부드럽게 펴 바를 수 있습니다.",
      },
    ],
  },
  {
    ...bottle("mist", [196, 768], 78, [42.1, 0, 100, 42.2]),
    number: "05",
    label: "Mist",
    name: "글리세린 미스트",
    category: "toner",
    ...sizes({ "100ml": 19000 }),
    description:
      "건조할 때 메이크업 위에도 뿌릴 수 있는 미스트입니다. 얼굴에서 한 뼘 정도 떨어뜨려 쓰세요.",
    ingredients: [
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
      ["병풀", "병풀을 우린 물을 사용했습니다."],
    ],
    howto: [
      "눈을 감고 얼굴에서 한 뼘 떨어진 거리에서 두 번 뿌립니다.",
      "손바닥으로 가볍게 눌러 마무리합니다.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "고운 분사 입자",
        text: "메이크업 위에 뿌려도 물방울이 작게 맺힙니다.",
      },
    ],
  },
  {
    ...bottle("centella-gel-cream", [651, 424], 32, [40.3, 0, 100, 41]),
    number: "10",
    label: "Gel Cream",
    name: "병풀 젤 크림",
    category: "cream",
    ...sizes({ "50ml": 30000 }),
    description: "여름철이나 아침에 얇게 펴 바르기 좋은 반투명 젤 크림입니다.",
    ingredients: [
      ["병풀", "병풀을 우린 물을 사용했습니다."],
      ["나이아신아마이드", "물에 잘 녹는 비타민 B3의 일종입니다."],
    ],
    howto: [
      "콩알만큼 덜어 얼굴 전체에 펴 바릅니다.",
      "번들거리는 부위는 손바닥으로 한 번 더 눌러 줍니다.",
    ],
    scenes: [
      {
        image: TEXTURES.gel,
        title: "반투명 젤",
        text: "펴 바르면 얇고 투명하게 퍼집니다.",
      },
    ],
  },
  {
    ...bottle("hand-cream", [205, 860], 90, [21.6, 9.8, 79.5, 56.6]),
    number: "11",
    label: "Hand Cream",
    name: "판테놀 핸드 크림",
    category: "balm",
    ...sizes({ "50ml": 16000, "100ml": 25000 }),
    description:
      "손등부터 손톱 둘레까지 바르는 핸드 크림입니다. 알루미늄 튜브 끝을 말아 가며 쓰세요.",
    ingredients: [
      ["판테놀", "수분을 끌어당기는 맑고 점도 높은 액체입니다."],
      ["글리세린", "수분을 끌어당기는 투명한 액체입니다."],
    ],
    howto: [
      "손등에 크림을 짜고 양손의 손등을 서로 비벼 줍니다.",
      "손끝과 손톱 둘레까지 펴 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "미끄러움이 적은 크림",
        text: "먼저 손등에 펴 바르면 손바닥에 크림이 덜 남습니다.",
      },
      {
        image: "scene-night.webp",
        title: "잠들기 전 손 관리",
        text: "잠들기 전에는 손끝과 손톱 둘레에 넉넉히 덧바르세요.",
      },
    ],
  },
  {
    ...bottle("body-cream", [314, 659], 70, [21.5, 9.9, 78.7, 50.8]),
    number: "12",
    label: "Body Cream",
    name: "세라마이드 바디 크림",
    category: "balm",
    ...sizes({ "150ml": 27000 }),
    description:
      "팔꿈치, 무릎, 발뒤꿈치처럼 거친 부위에 바르는 되직한 바디 크림입니다.",
    ingredients: [
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
      ["스쿠알란", "끈적임이 적고 가벼운 오일입니다."],
    ],
    howto: [
      "씻고 물기를 닦은 뒤 거친 부위에 문질러 바릅니다.",
      "발뒤꿈치에 바른 뒤에는 양말을 신습니다.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "밀도 높은 크림",
        text: "적은 양을 덜어 넓게 펴 바를 수 있습니다.",
      },
    ],
  },
  {
    ...bottle("lip-balm", [313, 326], 34, [24.8, 18.8, 63.1, 50]),
    number: "13",
    label: "Lip Balm",
    name: "스쿠알란 립 밤",
    category: "balm",
    ...sizes({ "10g": 12000 }),
    description:
      "색과 펄이 없는 립 밤입니다. 손끝으로 녹여 입술과 입가에 얇게 바르세요.",
    ingredients: [
      ["스쿠알란", "끈적임이 적고 가벼운 오일입니다."],
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
    ],
    howto: [
      "손끝으로 살살 문질러 녹입니다.",
      "입술과 입가에 얇게 펴 바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.balm,
        title: "손끝에서 녹는 밤",
        text: "알루미늄 통 안에서 손끝으로 살짝 문질러 덜어 씁니다.",
      },
    ],
  },
  {
    ...bottle("multi-balm", [459, 471], 46, [23.8, 18.1, 64.7, 52]),
    number: "14",
    label: "Multi Balm",
    name: "병풀 멀티 밤",
    category: "balm",
    ...sizes({ "30g": 22000, "60g": 36000 }),
    description:
      "볼, 손등, 팔꿈치에 함께 쓰는 밤입니다. 쌀알만큼 덜어 손끝에서 녹인 뒤 바르세요.",
    ingredients: [
      ["병풀", "병풀을 우린 오일을 사용했습니다."],
      ["세라마이드", "피부 각질층에도 있는 지질의 일종입니다."],
    ],
    howto: [
      "쌀알만큼 긁어 손끝에서 녹입니다.",
      "볼, 손등, 팔꿈치에 얇게 덧바릅니다.",
    ],
    scenes: [
      {
        image: TEXTURES.balm,
        title: "단단한 밤",
        text: "손끝에서 녹이면 오일처럼 얇게 퍼집니다.",
      },
    ],
  },
];

/** 첫 화면의 선반. PC 는 일곱 개, 휴대폰은 세 개씩 한 단이다. `line` 은 병이 서는 높이(사진 위에서부터 %). */
export const shelf: {
  wide: { image: string; line: number };
  tall: { image: string; line: number };
  cell: { image: string; line: number };
  items: string[];
} = {
  wide: { image: "wall-wide.webp", line: 76.7 },
  tall: { image: "wall-tall.webp", line: 77.5 },
  cell: { image: "wall-cell.webp", line: 86.9 },
  items: [
    "toner",
    "niacinamide-serum",
    "gel-cleanser",
    "panthenol-cream",
    "centella-water",
    "squalane-oil",
    "ceramide-lotion",
    "cleansing-oil",
    "lip-balm",
    "mist",
    "centella-gel-cream",
    "hand-cream",
    "multi-balm",
    "body-cream",
  ],
};

export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "세안부터 보습까지",
    image: "scene-wash.webp",
    items: ["gel-cleanser", "toner", "ceramide-lotion", "hand-cream"],
  },
  {
    title: "저녁에 쓰는 스킨케어",
    image: "scene-night.webp",
    items: [
      "cleansing-oil",
      "niacinamide-serum",
      "panthenol-cream",
      "multi-balm",
    ],
  },
  {
    title: "에센스 워터부터 립 밤까지",
    items: ["centella-water", "mist", "centella-gel-cream", "lip-balm"],
  },
];

/** 전성분·기능성 표시·사용기한·책임판매업자·제조국·주의사항은 실제 제품 기준으로 작성한다. */
export const legalFacts: [name: string, value: string][] = [];
export const detailNotice = "";
