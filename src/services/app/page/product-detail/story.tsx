"use client";
import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { ingredientHref } from "@/lib/shelf";
import { useCatalog } from "@/services/app/state/catalog";

/** 구매 정보 아래로 이어지는 상세페이지. 관리자 상품 수정의 "상세페이지"에서 고치고, 비운 칸은 나오지 않는다. */
export function Story({ detail }: { detail: ProductView["detail"] }) {
  const known = useCatalog((s) => s.home.suspend()).data?.ingredients ?? [];
  const { scenes, facts, table, notice, ingredients, howto } = detail;
  return (
    <div className="shop-story">
      {ingredients.length > 0 && (
        <section className="of-split">
          <h2>병에 담은 것</h2>
          <ul className="of-contents">
            {ingredients.map(({ name, text }) => {
              const match = known.find((item) => item.name === name);
              return (
                <li key={name}>
                  {match?.image && (
                    <img
                      src={match.image.thumb ?? match.image.url}
                      width={match.image.width}
                      height={match.image.height}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  <div>
                    <h3>
                      {match ? (
                        <Link href={ingredientHref(name)}>{name}</Link>
                      ) : (
                        name
                      )}
                      {match?.latin && (
                        <span className="of-latin" aria-hidden="true">
                          {match.latin}
                        </span>
                      )}
                    </h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {scenes.length > 0 && (
        <div className="of-scenes">
          {scenes.map(({ image, title, text }, index) => (
            <section key={image.url + index}>
              <img
                src={image.url}
                width={image.width}
                height={image.height}
                alt=""
                loading="lazy"
              />
              {title && <h2>{title}</h2>}
              {text && <p>{text}</p>}
            </section>
          ))}
        </div>
      )}
      {howto.length > 0 && (
        <section className="of-split">
          <h2>쓰는 방법</h2>
          <ol className="of-howto">
            {howto.map((text, index) => (
              <li key={index}>{text}</li>
            ))}
          </ol>
        </section>
      )}
      {table.rows.length > 0 && (
        <section className="of-split">
          <h2>{table.title}</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {table.columns.map((name, index) => (
                    <th key={index} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([name, ...values], row) => (
                  <tr key={row}>
                    <th scope="row">{name}</th>
                    {values.map((value, index) => (
                      <td key={index}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {(facts.length > 0 || notice) && (
        <section className="of-split">
          <h2>상품 정보</h2>
          <div>
            <dl className="of-facts">
              {facts.map(({ name, value }, index) => (
                <div key={index}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {notice && <p className="of-notice">{notice}</p>}
          </div>
        </section>
      )}
    </div>
  );
}
