"use client";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import type { StorefrontInput } from "@/lib/storefront";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { ImageField } from "@/services/admin/_components";

type ShelfInput = StorefrontInput["shelf"];
type Ingredient = StorefrontInput["ingredients"][number];

export function swap<T>(items: T[], index: number, other: number) {
  const next = [...items];
  [next[index], next[other]] = [next[other], next[index]];
  return next;
}

const PHOTOS = [
  ["wide", "PC 첫 화면", "가로 16:9"],
  ["tall", "휴대폰 첫 화면", "세로 2:3"],
  ["cell", "상품 목록 한 칸", "세로 3:4"],
] as const;

/** 첫 화면의 빈 선반 사진 세 장과, 그 위에 세울 상품. */
export function ShelfFields({
  shelf,
  picking,
  onPick,
  onChange,
}: {
  shelf: ShelfInput;
  picking: boolean;
  onPick(): void;
  onChange(shelf: ShelfInput): void;
}) {
  return (
    <Group
      title="첫 화면 선반"
      help="빈 선반을 정면에서 찍은 사진 위에 병이 섭니다. 병이 서는 높이는 사진 위에서부터 선반 윗면까지의 비율입니다."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {PHOTOS.map(([key, name, ratio]) => {
          const photo = shelf[key];
          return (
            <div key={key} className="space-y-3">
              {photo && (
                <div className="relative w-fit">
                  <img
                    src={photo.image.thumb ?? photo.image.url}
                    width={photo.image.width}
                    height={photo.image.height}
                    alt={`${name} 사진`}
                    className="h-44 w-auto"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 border-t border-dashed border-foreground"
                    style={{ top: `${photo.line}%` }}
                  />
                </div>
              )}
              <ImageField
                label={name}
                helperText={ratio}
                onImage={(image) =>
                  onChange({
                    ...shelf,
                    [key]: { line: photo?.line ?? 78, image },
                  })
                }
              />
              {photo && (
                <TextField label="병이 서는 높이 (%)">
                  <Input
                    type="number"
                    min={40}
                    max={96}
                    step={0.1}
                    value={photo.line}
                    onChange={(event) =>
                      onChange({
                        ...shelf,
                        [key]: { ...photo, line: Number(event.target.value) },
                      })
                    }
                  />
                </TextField>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <Button type="button" aria-pressed={picking} onClick={onPick}>
          상품 선택
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => onChange({ ...shelf, productIds: [] })}
        >
          선택 초기화
        </Button>
        <p className="text-body-sm">
          {shelf.productIds.length}개 선택 · 선택한 순서로 섭니다. PC는 일곱
          개씩, 휴대폰은 세 개씩 한 단입니다.
        </p>
      </div>
    </Group>
  );
}

/** 성분으로 찾기에 나오는 이름과 설명. 상품은 주요 성분의 이름으로 잇는다. */
export function IngredientFields({
  ingredients,
  onChange,
}: {
  ingredients: Ingredient[];
  onChange(ingredients: Ingredient[]): void;
}) {
  const update = (index: number, patch: Partial<Ingredient>) =>
    onChange(
      ingredients.map((item, i) =>
        i === index ? { ...item, ...patch } : item,
      ),
    );
  return (
    <Group
      title="성분으로 찾기"
      help="상품의 주요 성분에 같은 이름을 적으면 이어집니다. 설명에는 무엇인지만 적고 효능은 적지 마세요."
    >
      {ingredients.map((item, index) => (
        <div key={index} className="flex flex-wrap items-end gap-3">
          {item.image && (
            <img
              src={item.image.thumb ?? item.image.url}
              width={item.image.width}
              height={item.image.height}
              alt=""
              className="size-16 object-cover"
            />
          )}
          <Input
            aria-label={`성분 ${index + 1} 이름`}
            placeholder="판테놀"
            className="max-w-36"
            maxLength={20}
            value={item.name}
            onChange={(event) => update(index, { name: event.target.value })}
          />
          <Input
            aria-label={`성분 ${index + 1} 영어 이름`}
            placeholder="Panthenol"
            className="max-w-36"
            maxLength={24}
            value={item.latin}
            onChange={(event) => update(index, { latin: event.target.value })}
          />
          <Input
            aria-label={`성분 ${index + 1} 설명`}
            placeholder="무엇인지 한 줄"
            className="min-w-60 flex-1"
            maxLength={80}
            value={item.text}
            onChange={(event) => update(index, { text: event.target.value })}
          />
          <div className="flex">
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={`성분 ${index + 1} 위로`}
              disabled={index === 0}
              onClick={() => onChange(swap(ingredients, index, index - 1))}
            >
              <ArrowUp />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={`성분 ${index + 1} 아래로`}
              disabled={index === ingredients.length - 1}
              onClick={() => onChange(swap(ingredients, index, index + 1))}
            >
              <ArrowDown />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={`성분 ${index + 1} 제거`}
              onClick={() =>
                onChange(ingredients.filter((_, i) => i !== index))
              }
            >
              <Trash2 />
            </Button>
          </div>
          <ImageField
            label={`${item.name || `성분 ${index + 1}`} 사진`}
            onImage={(image) => update(index, { image })}
          />
        </div>
      ))}
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={ingredients.length >= 8}
        onClick={() =>
          onChange([...ingredients, { name: "", latin: "", text: "" }])
        }
      >
        성분 추가
      </Button>
    </Group>
  );
}

function Group({
  title,
  help,
  children,
}: {
  title: string;
  help: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-card border border-border p-4">
      <h3 className="text-title-md">{title}</h3>
      <p className="text-body-sm text-muted-foreground">{help}</p>
      {children}
    </section>
  );
}
