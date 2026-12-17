"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useLang } from "@/components/Language";
import { money } from "@/lib/i18n";
import type { Order } from "@/lib/types";

const subscribe = () => () => {};
const read = () => { try { return sessionStorage.getItem("orbe-order"); } catch { return null; } };

export default function OrderPlaced() {
  const { lang, t } = useLang();
  const stored = useSyncExternalStore(subscribe, read, () => null);
  const [copied, setCopied] = useState(false);
  const order: (Order & { names?: Record<number, string> }) | null = stored ? JSON.parse(stored) : null;
  const copy = async (number: string) => {
    try { await navigator.clipboard.writeText(number); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <div className="wrap page prose">
      <title>{`${t.yourOrder} | Orbelle`}</title>
      {order ? (
        <>
          <h1>{t.thanks}</h1>
          <div className="order-number">
            <span>{t.orderNumber}</span>
            <strong><bdi>{order.number}</bdi></strong>
            <button type="button" className="button button-outline" onClick={() => copy(order.number)}>{copied ? t.copied : t.copy}</button>
            <span role="status" className="visually-hidden">{copied ? t.copied : ""}</span>
          </div>
          <p>{t.thanksBody}</p>
          <section className="next-steps" aria-labelledby="next-title">
            <h2 id="next-title">{t.nextTitle}</h2>
            <ol>{t.nextSteps.map((step) => <li key={step}>{step}</li>)}</ol>
          </section>
          <div className="summary">
            <ul>{order.lines.map((l) => <li key={`${l.productId}-${l.size}`}><span>{l.quantity} × {order.names?.[l.productId] ?? l.name}{l.size && `${t.sep}${t.size} ${l.size}`}</span><span>{money(l.unitPrice * l.quantity, lang)}</span></li>)}</ul>
            <p className="line"><span>{t.delivery}</span><span>{order.delivery === 0 ? t.free : money(order.delivery, lang)}</span></p>
            <p className="total"><span>{t.total}</span><span>{money(order.total, lang)}</span></p>
          </div>
          <Link href="/suivi" className="button">{t.trackOrder}</Link>
          <Link href="/shop" className="text-link">{t.keepBrowsing}</Link>
        </>
      ) : (
        <><h1>{t.noOrder}</h1><p>{t.noOrderBody}</p><Link href="/shop" className="button">{t.keepBrowsing}</Link></>
      )}
    </div>
  );
}
