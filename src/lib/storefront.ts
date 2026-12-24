import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
/** 빈 선반 사진. `line` 은 병이 서는 높이로, 사진 위에서부터의 비율(%)이다. */
const shelfPhotoSchema = z.object({
  image: imageSchema,
  line: z.number().min(40).max(96),
});
export const storefrontSchema = z.object({
  /** 첫 화면의 선반. 배너이면서 상품 목록이다. */
  shelf: z
    .object({
      /** PC 첫 화면. 가로 16:9 이고, 낮은 화면에서는 위가 잘린다. */
      wide: shelfPhotoSchema.optional(),
      /** 휴대폰 첫 화면. 세로 2:3. */
      tall: shelfPhotoSchema.optional(),
      /** 상품 목록과 상세의 한 칸. 세로 3:4. */
      cell: shelfPhotoSchema.optional(),
      productIds: z.array(entityId).max(28).default([]),
    })
    .default({ productIds: [] }),
  /** 성분으로 찾기. 상품의 주요 성분과 이름으로 잇는다. */
  ingredients: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(20),
        /** 라벨과 큰 제목에 나오는 영어 이름. */
        latin: z.string().trim().max(24).default(""),
        /** 무엇인지 한 줄. */
        text: z.string().trim().max(80).default(""),
        /** 원료 사진. 정사각형. */
        image: imageSchema.optional(),
      }),
    )
    .max(8)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
        /** 상품과 함께 놓는 큰 사진. 비우면 상품만 나온다. */
        image: imageSchema.optional(),
      }),
    )
    .max(24)
    .default([]),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type ShelfPhoto = z.infer<typeof shelfPhotoSchema>;
export type StorefrontView = {
  name: string;
  shelf: Omit<StorefrontInput["shelf"], "productIds"> & {
    products: ProductView[];
  };
  ingredients: StorefrontInput["ingredients"];
  collections: {
    title: string;
    image?: ImageAsset;
    products: ProductView[];
  }[];
  categories: CategoryView[];
};
export const emptyStorefront = (): StorefrontInput => ({
  shelf: { productIds: [] },
  ingredients: [],
  collections: [],
});
