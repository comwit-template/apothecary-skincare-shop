import { z } from "zod";
import { imageSchema } from "./image";

const cell = z.string().trim().max(40);

const percent = z.number().min(0).max(100);
/** 바탕을 지운 병 사진과, 빈 라벨 위에 글자를 얹을 자리. */
const packSchema = z.object({
  /** 바탕이 투명하고 병의 가장자리에 딱 맞게 자른 사진(webp, png). */
  image: imageSchema,
  /** 선반에 섰을 때의 키. 가장 큰 병이 100이다. */
  height: z.number().min(10).max(100),
  /** 라벨의 자리. 병 사진에 대한 비율(%)이다. */
  label: z.object({
    top: percent,
    left: percent,
    width: percent,
    height: percent,
  }),
});

/**
 * 상품 상세페이지의 본문. 상품마다 `products.detail` 에 JSON 으로 저장하고 관리자에서 고친다.
 * 모든 칸은 비워 둘 수 있고, 비운 칸은 화면에 나오지 않는다.
 */
export const productDetailSchema = z.object({
  /** 라벨에 큰 글씨로 나오는 영어 이름. */
  label: z.string().trim().max(30).default(""),
  /** 라벨에 나오는 번호. */
  number: z.string().trim().max(6).default(""),
  /** 선반에 세우는 병. 비우면 첫 번째 상품 사진을 세우고 라벨 글자는 얹지 않는다. */
  pack: packSchema.optional(),
  /** 주요 성분과 짧은 설명. 전성분은 `facts` 에 적는다. */
  ingredients: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(40),
        text: z.string().trim().max(120).default(""),
      }),
    )
    .max(8)
    .default([]),
  /** 쓰는 방법. 위에서부터 차례대로 읽는다. */
  howto: z.array(z.string().trim().min(1).max(160)).max(6).default([]),
  /** 큰 사진과 짧은 글. 위에서부터 이어진다. */
  scenes: z
    .array(
      z.object({
        image: imageSchema,
        title: z.string().trim().max(60).default(""),
        text: z.string().trim().max(300).default(""),
      }),
    )
    .max(12)
    .default([]),
  /** 옵션 값(예: 검정)에 붙이는 색과 사진. `value` 는 SKU 옵션 값과 같고 `image` 는 이 상품 사진 중 하나의 주소다. */
  swatches: z
    .array(
      z.object({
        value: z.string().trim().min(1).max(60),
        color: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .optional(),
        image: z.string().optional(),
      }),
    )
    .max(20)
    .default([]),
  /** 소재, 원산지, 보관처럼 이름과 값으로 적는 정보. */
  facts: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(30),
        value: z.string().trim().min(1).max(200),
      }),
    )
    .max(20)
    .default([]),
  /** 크기나 성분처럼 여러 줄로 비교하는 표. */
  table: z
    .object({
      title: z.string().trim().max(40).default(""),
      columns: z.array(cell).max(8).default([]),
      rows: z.array(z.array(cell).max(8)).max(20).default([]),
    })
    .default({ title: "", columns: [], rows: [] }),
  /** 맨 아래에 작게 나오는 안내. */
  notice: z.string().trim().max(300).default(""),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;
export const emptyProductDetail = (): ProductDetail =>
  productDetailSchema.parse({});
