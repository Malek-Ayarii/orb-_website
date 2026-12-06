"use client";

import Link from "next/link";
import { useState } from "react";
import { addToBag } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useLang } from "./Language";

export function Purchase({ product }: { product: Product }) {
  const { t } = useLang();
  const [size, setSize] = useState<string | null>(null);
  const [message, setMessage] = useState<"added" | "size" | "limit" | null>(null);
  const needsSize = product.sizes.length > 0;

  const add = () => {
    if (needsSize && !size) return setMessage("size");
    setMessage(addToBag(product, size) ? "added" : "limit");
  };

  return (
    <div className="purchase">
      {needsSize && (
        <fieldset aria-describedby="purchase-message">
          <legend>{t.size}</legend>
          <div className="sizes">
            {product.sizes.map((option) => (
              <label key={option}>
                <input type="radio" name="size" value={option} checked={size === option} onChange={() => { setSize(option); setMessage(null); }} />
                <span>{option}</span>
              </label>
            ))}
          </div>
          <Link href="/info/tailles" className="text-link">{t.sizeGuide}</Link>
        </fieldset>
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
