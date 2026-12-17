"use client";

import Link from "next/link";
import { useState } from "react";
import { addToBag } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useLang } from "./Language";

function SizeBoxes({ name, legend, sizes, value, onChange }: { name: string; legend: string; sizes: string[]; value: string | null; onChange: (size: string) => void }) {
  return (
    <fieldset aria-describedby="purchase-message">
      <legend>{legend}</legend>
      <div className="sizes">
        {sizes.map((option) => (
          <label key={option}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Size boxes and the add button. A pair of rings takes one size per ring, sent as "slim + wide". */
export function Purchase({ product }: { product: Product }) {
  const { t } = useLang();
  const pair = product.tags.includes("pair");
  const [first, setFirst] = useState<string | null>(null);
  const [second, setSecond] = useState<string | null>(null);
  const [message, setMessage] = useState<"added" | "size" | "limit" | null>(null);
  const needsSize = product.sizes.length > 0;
  const size = !needsSize ? null : pair ? (first && second ? `${first} + ${second}` : null) : first;

  const add = () => {
    if (needsSize && !size) return setMessage("size");
    setMessage(addToBag(product, size) ? "added" : "limit");
  };
  const choose = (set: (s: string) => void) => (s: string) => { set(s); setMessage(null); };

  return (
    <div className="purchase">
      {needsSize && (
        <div className="size-choice">
          <SizeBoxes name="size" legend={pair ? t.sizeSlim : t.size} sizes={product.sizes} value={first} onChange={choose(setFirst)} />
          {pair && <SizeBoxes name="size-wide" legend={t.sizeWide} sizes={product.sizes} value={second} onChange={choose(setSecond)} />}
          <Link href="/info/tailles" className="text-link">{t.sizeGuide}</Link>
          <details className="size-help">
            <summary>{t.sizeUnsure}</summary>
            <p>{t.sizeUnsureBody}</p>
          </details>
        </div>
      )}
      <button type="button" className="button" onClick={add} disabled={product.stock === 0}>{product.stock === 0 ? t.soldOut : t.home.add}</button>
      <p id="purchase-message" role="status" className={message === "added" ? "note" : "note note-error"}>
        {message === "added" && <>{t.addedLong} <Link href="/bag">{t.viewCart}</Link></>}
        {message === "size" && t.pickSize}
        {message === "limit" && t.limit}
      </p>
    </div>
  );
}
