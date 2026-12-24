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
    text: "비타민 B5의 한 종류예요. 물을 붙잡아 두는 맑고 되직한 액체예요.",
    image: "raw-panthenol.webp",
  },
  {
    name: "나이아신아마이드",
    latin: "Niacinamide",
    text: "비타민 B3의 한 종류예요. 물에 잘 녹는 고운 흰 가루예요.",
    image: "raw-niacinamide.webp",
  },
  {
    name: "병풀",
    latin: "Centella",
    text: "축축한 땅에 낮게 자라는 풀이에요. 잎과 줄기를 우려 써요.",
    image: "raw-centella.webp",
  },
  {
    name: "스쿠알란",
    latin: "Squalane",
    text: "올리브에서 얻는 맑은 기름이에요. 가볍고 끈적임이 적어요.",
    image: "raw-squalane.webp",
  },
  {
    name: "세라마이드",
    latin: "Ceramide",
    text: "피부 겉층에도 있는 지질의 한 종류예요. 얇은 비늘 모양이에요.",
    image: "raw-ceramide.webp",
  },
  {
    name: "글리세린",
    latin: "Glycerin",
    text: "식물 기름에서 얻는 투명하고 끈끈한 액체예요. 물기를 끌어당겨요.",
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
      "세안하고 가장 먼저 바르는 묽은 토너예요. 손에 덜어 얼굴을 감싸듯 눌러 주세요.",
    ingredients: [
      ["판테놀", "묽은 토너에 촉촉함을 더해요."],
      ["글리세린", "바르고 나서 당기지 않아요."],
    ],
    howto: [
      "세안한 뒤 물기가 마르기 전에 손바닥에 덜어요.",
      "볼, 이마, 턱 순서로 눌러 발라요.",
      "건조한 날은 한 번 더 겹쳐요.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "물처럼 묽어요",
        text: "끈적이지 않아 여러 번 겹쳐 바르기 좋아요.",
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
      "스포이트로 세 방울씩 쓰는 투명한 세럼이에요. 토너 다음, 크림 전에 발라요.",
    ingredients: [
      ["나이아신아마이드", "물에 잘 녹아 가볍게 발려요."],
      ["판테놀", "세럼이 마른 뒤에도 촉촉해요."],
    ],
    howto: [
      "토너가 마른 뒤 세 방울을 손바닥에 떨어뜨려요.",
      "두 손을 맞대 넓게 편 다음 얼굴에 눌러요.",
    ],
    scenes: [
      {
        image: TEXTURES.serum,
        title: "또르르 맺히는 세럼",
        text: "살짝 도톰해서 흘러내리지 않아요.",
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
      "투명하고 부드러운 젤이에요. 아침에도 저녁에도 물에 풀어 가볍게 씻어요.",
    ingredients: [
      ["글리세린", "씻고 나서 당기는 느낌을 줄여요."],
      ["판테놀", "헹군 뒤에 촉촉함이 남아요."],
    ],
    howto: [
      "젖은 손에 두 번 펌핑해요.",
      "손에서 물과 섞은 뒤 얼굴에 둥글게 문질러요.",
      "미지근한 물로 충분히 헹궈요.",
    ],
    scenes: [
      {
        image: TEXTURES.gel,
        title: "물에 풀리는 투명한 젤",
        text: "문지를수록 얇아지고 금세 헹궈져요.",
      },
      {
        image: TEXTURES.foam,
        title: "비비면 잔거품이 올라와요",
        text: "거품망 없이 손으로만 문질러도 넉넉해요.",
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
      "모양이 그대로 남는 되직한 크림이에요. 마지막에 발라 촉촉함을 덮어요.",
    ingredients: [
      ["판테놀", "되직한 크림에 넉넉히 담았어요."],
      ["스쿠알란", "뻑뻑하지 않게 펴 발려요."],
      ["세라마이드", "바른 뒤에 부드럽게 감싸요."],
    ],
    howto: [
      "손등에 콩알만큼 덜어 손끝으로 녹여요.",
      "건조한 볼과 입가부터 눌러 발라요.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "보기보다 가볍게 녹아요",
        text: "손의 온기로 부드러워져 끈적임이 적어요.",
      },
      {
        image: "scene-night.webp",
        title: "손과 팔꿈치까지",
        text: "얼굴에 바르고 남은 양은 손등에 펴 발라요.",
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
      "병풀을 우린 물로 만든 에센스예요. 솜에 적셔 볼에 잠깐 올려 두어도 좋아요.",
    ingredients: [
      ["병풀", "잎과 줄기를 우린 물을 담았어요."],
      ["글리세린", "금세 마르지 않게 해요."],
    ],
    howto: [
      "손바닥에 동전 크기로 덜어 눌러 발라요.",
      "솜에 적셔 볼에 올릴 때는 3분을 넘기지 않아요.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "맑고 산뜻해요",
        text: "여러 번 덧발라도 무겁지 않아요.",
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
      "크림에 한 방울 섞거나 마지막에 얇게 덧발라요. 가볍고 향이 약한 오일이에요.",
    ingredients: [
      ["스쿠알란", "맑고 가벼운 기름이라 얇게 펴져요."],
      ["세라마이드", "바르고 난 결이 매끈해요."],
    ],
    howto: [
      "한두 방울을 손바닥에 떨어뜨려 비벼요.",
      "크림 위에 얇게 눌러 덮어요.",
    ],
    scenes: [
      {
        image: TEXTURES.oil,
        title: "맑고 가벼운 오일",
        text: "두 방울이면 얼굴 전체에 넉넉해요.",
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
      "얼굴과 몸에 함께 쓰는 묽은 로션이에요. 씻고 나와 넓게 펴 발라요.",
    ingredients: [
      ["세라마이드", "묽은 로션이라 넓게 펴 바르기 좋아요."],
      ["글리세린", "촉촉함이 오래 이어져요."],
    ],
    howto: [
      "두 번 펌핑해 손바닥에 덜어요.",
      "팔과 다리는 길게, 얼굴은 얇게 발라요.",
    ],
    scenes: [
      {
        image: TEXTURES.milk,
        title: "묽게 흐르는 로션",
        text: "빠르게 펴지고 하얗게 남지 않아요.",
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
      "화장한 날 먼저 쓰는 오일이에요. 마른 얼굴에 문지르고 물을 묻히면 우윳빛으로 바뀌어요.",
    ingredients: [
      ["스쿠알란", "뻑뻑하지 않게 문질러져요."],
      ["글리세린", "헹군 뒤에 당기지 않아요."],
    ],
    howto: [
      "마른 손에 두세 번 펌핑해 얼굴에 문질러요.",
      "물을 조금 묻혀 우윳빛이 되면 헹궈요.",
      "젤 클렌저로 한 번 더 씻어요.",
    ],
    scenes: [
      {
        image: TEXTURES.oil,
        title: "묵직하지 않은 오일",
        text: "눈가까지 부드럽게 미끄러져요.",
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
      "안개처럼 고운 미스트예요. 책상이나 가방에 두고 건조할 때 뿌려요.",
    ingredients: [
      ["글리세린", "뿌린 물기가 천천히 말라요."],
      ["병풀", "우린 물을 산뜻하게 담았어요."],
    ],
    howto: [
      "눈을 감고 한 뼘 떨어져서 두 번 뿌려요.",
      "손바닥으로 가볍게 눌러 마무리해요.",
    ],
    scenes: [
      {
        image: TEXTURES.water,
        title: "고운 물 입자",
        text: "화장한 위에도 크게 맺히지 않아요.",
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
    description:
      "여름이나 아침에 쓰기 좋은 반투명한 크림이에요. 바르면 금세 얇아져요.",
    ingredients: [
      ["병풀", "우린 물로 가볍게 만들었어요."],
      ["나이아신아마이드", "산뜻한 젤에 잘 섞여요."],
    ],
    howto: [
      "콩알만큼 덜어 얼굴 전체에 펴요.",
      "번들거리는 곳은 손바닥으로 한 번 눌러요.",
    ],
    scenes: [
      {
        image: TEXTURES.gel,
        title: "금세 투명해지는 젤",
        text: "무거운 크림이 부담스러운 날 발라요.",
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
      "알루미늄 튜브에 담은 핸드 크림이에요. 끝에서부터 돌돌 말아 쓰세요.",
    ingredients: [
      ["판테놀", "자주 씻는 손에 촉촉함을 더해요."],
      ["글리세린", "바른 뒤에도 뻣뻣하지 않아요."],
    ],
    howto: [
      "손등에 짜서 손등끼리 먼저 비벼요.",
      "손끝과 손톱 둘레까지 펴 발라요.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "미끄럽지 않은 크림",
        text: "바르고 바로 휴대폰을 들어도 괜찮아요.",
      },
      {
        image: "scene-night.webp",
        title: "자기 전에 한 번 더",
        text: "머리맡에 두고 넉넉히 발라요.",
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
      "팔꿈치, 무릎, 발뒤꿈치처럼 거친 곳에 바르는 되직한 크림이에요.",
    ingredients: [
      ["세라마이드", "되직하게 감싸요."],
      ["스쿠알란", "두껍게 발라도 겉돌지 않아요."],
    ],
    howto: [
      "씻고 물기를 닦은 뒤 거친 곳에 문질러요.",
      "발뒤꿈치는 바르고 양말을 신어요.",
    ],
    scenes: [
      {
        image: TEXTURES.cream,
        title: "되직하고 든든해요",
        text: "적은 양으로 넓게 펴져요.",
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
      "작은 알루미늄 통에 담은 립 밤이에요. 손끝으로 녹여 얇게 발라요.",
    ingredients: [
      ["스쿠알란", "번들거림 없이 얇게 발려요."],
      ["세라마이드", "부드러운 막을 만들어요."],
    ],
    howto: ["손끝으로 살살 문질러 녹여요.", "입술과 입가에 얇게 펴 발라요."],
    scenes: [
      {
        image: TEXTURES.balm,
        title: "손끝에서 녹는 밤",
        text: "색도 펄도 없어 언제나 바르기 편해요.",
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
      "얼굴에도 손에도 쓰는 반고체 밤이에요. 바람 부는 날 외출 전에 덧발라요.",
    ingredients: [
      ["병풀", "우린 기름을 섞었어요."],
      ["세라마이드", "단단했다가 부드럽게 녹아요."],
    ],
    howto: [
      "쌀알만큼 긁어 손끝에서 녹여요.",
      "볼, 손등, 팔꿈치에 얇게 덧발라요.",
    ],
    scenes: [
      {
        image: TEXTURES.balm,
        title: "긁어서 쓰는 단단한 밤",
        text: "녹으면 오일처럼 얇아져요.",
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
    title: "세면대 위 네 가지",
    image: "scene-wash.webp",
    items: ["gel-cleanser", "toner", "ceramide-lotion", "hand-cream"],
  },
  {
    title: "자기 전 네 가지",
    image: "scene-night.webp",
    items: [
      "cleansing-oil",
      "niacinamide-serum",
      "panthenol-cream",
      "multi-balm",
    ],
  },
  {
    title: "선반에 채워 둘 것",
    items: ["centella-water", "mist", "centella-gel-cream", "lip-balm"],
  },
];

/** 상품마다 「상품 정보」 아래에 붙는다. 판매하기 전에 포장에 적힌 내용으로 채울 자리다. */
export const legalFacts: [name: string, value: string][] = [
  ["전성분", "포장에 적힌 전성분을 그대로 적어 주세요"],
  ["기능성 화장품", "심사받은 제품만 심사 내용을 그대로 적어 주세요"],
  ["사용기한", "제조번호와 함께 적어 주세요"],
  ["화장품책임판매업자", "회사 이름을 적어 주세요"],
  ["제조국", "제조국을 적어 주세요"],
  ["사용할 때 주의사항", "포장에 적힌 주의사항을 그대로 적어 주세요"],
];

export const detailNotice =
  "견본 상품이에요. 사진은 AI로 만들었고 이름, 가격, 용량, 성분은 예시예요.";
