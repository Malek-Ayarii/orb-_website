"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fill, money, nameOf } from "@/lib/i18n";
import { bagCount, bagTotal, refreshBag, restoreLine, setQuantity, useBag, type BagLine } from "@/lib/store";
import { Assurances } from "./Assurances";
import { useLang } from "./Language";
import { Picture } from "./Picture";
import { Totals, type DeliveryTerms } from "./Totals";

export function BagView({ terms }: { terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const lines = useBag();
  const [removed, setRemoved] = useState<{ line: BagLine; index: number } | null>(null);
  useEffect(() => { void refreshBag(); }, []);
  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), 8000);
    return () => clearTimeout(timer);
  }, [removed]);
  const held = (id: number) => bagCount(lines.filter((l) => l.productId === id));
  const blocked = lines.some((l) => held(l.productId) > l.stock);
  const remove = (line: BagLine, index: number) => { setQuantity(line, 0); setRemoved({ line, index }); };

  const undo = removed && (
    <p className="undo" role="status">
      <span>{fill(t.removed, { x: nameOf(removed.line, lang) })}</span>
      <button type="button" className="text-link" onClick={() => { restoreLine(removed.line, removed.index); setRemoved(null); }}>{t.undo}</button>
    </p>
  );

  return (
    <div className="wrap page">
      <div className="page-head"><h1>{t.home.cart}</h1></div>
      {lines.length === 0 ? (
        <div className="empty">{undo}<p>{t.cartEmpty}</p><Link href="/shop" className="button">{t.browse}</Link></div>
      ) : (
        <div className="split">
          <div>
            {undo}
            <ul className="lines">
              {lines.map((line, index) => {
                const name = nameOf(line, lang);
                return (
                  <li key={`${line.productId}-${line.size}`}>
                    <Picture src={line.image} alt="" />
                    <div>
                      <Link href={`/products/${line.slug}`} className="line-name">{name}</Link>
                      {line.size && <p className="note">{t.size} {line.size}</p>}
                      <div className="stepper">
                        <button type="button" aria-label={`${t.less}, ${name}`} disabled={line.quantity <= 1} onClick={() => setQuantity(line, line.quantity - 1)}>−</button>
                        <span aria-live="polite">{line.quantity}</span>
                        <button type="button" aria-label={`${t.more}, ${name}`} disabled={held(line.productId) >= line.stock} onClick={() => setQuantity(line, line.quantity + 1)}>+</button>
                        <button type="button" className="text-link" onClick={() => remove(line, index)} aria-label={`${t.remove}, ${name}`}>{t.remove}</button>
                      </div>
                      {held(line.productId) > line.stock && <p className="note note-error">{line.stock === 0 ? t.gone : fill(t.tooMany, { x: line.stock })}</p>}
                    </div>
                    <span className="price">{money(line.price * line.quantity, lang)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <aside className="summary">
            <h2>{t.yourOrder}</h2>
            <Totals goods={bagTotal(lines)} terms={terms} />
            {blocked ? <button className="button" disabled>{t.checkout}</button> : <Link href="/checkout" className="button">{t.checkout}</Link>}
            <Assurances terms={terms} />
          </aside>
        </div>
      )}
    </div>
  );
}
