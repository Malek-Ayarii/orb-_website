"use client";

import Link from "next/link";
import { useEffect } from "react";
import { fill, money, nameOf } from "@/lib/i18n";
import { bagCount, bagTotal, refreshBag, setQuantity, useBag } from "@/lib/store";
import { useLang } from "./Language";
import { Picture } from "./Picture";
import { Totals, type DeliveryTerms } from "./Totals";

export function BagView({ terms }: { terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const lines = useBag();
  useEffect(() => { void refreshBag(); }, []);
  const held = (id: number) => bagCount(lines.filter((l) => l.productId === id));
  const blocked = lines.some((l) => held(l.productId) > l.stock);

  return (
    <div className="wrap page">
      <div className="page-head"><h1>{t.home.cart}</h1></div>
      {lines.length === 0 ? (
        <div className="empty"><p>{t.cartEmpty}</p><Link href="/shop" className="button">{t.browse}</Link></div>
      ) : (
        <div className="split">
          <ul className="lines">
            {lines.map((line) => {
              const name = nameOf(line, lang);
              return (
                <li key={`${line.productId}-${line.size}`}>
                  <Picture src={line.image} alt="" />
                  <div>
                    <Link href={`/products/${line.slug}`} className="line-name">{name}</Link>
                    {line.size && <p className="note">{t.size} {line.size}</p>}
                    <div className="stepper">
                      <button type="button" aria-label={`${t.less}, ${name}`} onClick={() => setQuantity(line, line.quantity - 1)}>−</button>
                      <span aria-live="polite">{line.quantity}</span>
                      <button type="button" aria-label={`${t.more}, ${name}`} disabled={held(line.productId) >= line.stock} onClick={() => setQuantity(line, line.quantity + 1)}>+</button>
                      <button type="button" className="text-link" onClick={() => setQuantity(line, 0)} aria-label={`${t.remove}, ${name}`}>{t.remove}</button>
                    </div>
                    {held(line.productId) > line.stock && <p className="note note-error">{line.stock === 0 ? t.gone : fill(t.tooMany, { x: line.stock })}</p>}
                  </div>
                  <span className="price">{money(line.price * line.quantity, lang)}</span>
                </li>
              );
            })}
          </ul>
          <aside className="summary">
            <Totals goods={bagTotal(lines)} terms={terms} />
            {blocked ? <button className="button" disabled>{t.checkout}</button> : <Link href="/checkout" className="button">{t.checkout}</Link>}
          </aside>
        </div>
      )}
    </div>
  );
}
