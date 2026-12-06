"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { money, nameOf } from "@/lib/i18n";
import { addToBag } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useLang } from "./Language";
import { Picture } from "./Picture";
import { WishButton } from "./WishButton";

export function Price({ product }: { product: Pick<Product, "price" | "compareAtPrice"> }) {
  const { lang, t } = useLang();
  if (!product.compareAtPrice) return <span className="price">{money(product.price, lang)}</span>;
  return (
    <span className="price">
      <span className="visually-hidden">{t.now} </span>
      <span className="price-sale">{money(product.price, lang)}</span>{" "}
      <span className="visually-hidden">{t.was} </span>
      <s>{money(product.compareAtPrice, lang)}</s>
    </span>
  );
}

function CardAction({ product }: { product: Product }) {
  const { lang, t } = useLang();
  const [result, setResult] = useState<"added" | "limit" | null>(null);
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 2200);
    return () => clearTimeout(timer);
  }, [result]);

  if (product.stock === 0) return <button type="button" className="card-add" disabled>{t.soldOut}</button>;
  if (product.sizes.length > 0) return <Link href={`/products/${product.slug}`} className="card-add" aria-label={`${t.chooseSize}, ${nameOf(product, lang)}`}>{t.chooseSize}</Link>;
  return (
    <>
      <button type="button" className="card-add" data-added={result === "added" || undefined} aria-label={`${t.home.add}, ${nameOf(product, lang)}`} onClick={() => setResult(addToBag(product, null) ? "added" : "limit")}>
        {result === "added" ? `${t.added} ✓` : t.home.add}
      </button>
      <span role="status" className={result === "limit" ? "note note-error" : "visually-hidden"}>{result === "added" ? t.addedLong : result === "limit" ? t.limit : ""}</span>
    </>
  );
}

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { lang, t } = useLang();
  const name = nameOf(product, lang);
  return (
    <li className="card">
      <div className="card-image">
        <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true"><Picture src={product.images[0]} alt="" eager={eager} /></Link>
        {product.tags.includes("new") && <span className="badge">{t.home.newBadge}</span>}
        <WishButton slug={product.slug} name={name} />
      </div>
      <Link href={`/products/${product.slug}`} className="card-name">{name}</Link>
      <Price product={product} />
      <CardAction product={product} />
    </li>
  );
}
