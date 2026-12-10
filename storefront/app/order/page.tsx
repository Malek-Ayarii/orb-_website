"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useLang } from "@/components/Language";
import { money } from "@/lib/i18n";
import type { Order } from "@/lib/types";

const subscribe = () => () => {};
const read = () => { try { return sessionStorage.getItem("orbe-order"); } catch { return null; } };

export default function OrderPlaced() {
  const { lang, t } = useLang();
  const stored = useSyncExternalStore(subscribe, read, () => null);
  const order: (Order & { names?: Record<number, string> }) | null = stored ? JSON.parse(stored) : null;
  return (
    <div className="wrap page prose">
      <title>{`${t.yourOrder} | Orbelle`}</title>
      {order ? (
        <>
          <h1>{t.thanks}</h1>
          <p>{t.orderNumber}: <strong><bdi>{order.number}</bdi></strong>. {t.thanksBody}</p>
          <div className="summary">
            <ul>{order.lines.map((l) => <li key={`${l.productId}-${l.size}`}><span>{l.quantity} × {order.names?.[l.productId] ?? l.name}{l.size && `, ${t.size} ${l.size}`}</span><span>{money(l.unitPrice * l.quantity, lang)}</span></li>)}</ul>
            <p className="line"><span>{t.delivery}</span><span>{order.delivery === 0 ? t.free : money(order.delivery, lang)}</span></p>
            <p className="total"><span>{t.total}</span><span>{money(order.total, lang)}</span></p>
          </div>
        </>
      ) : <><h1>{t.noOrder}</h1><p>{t.noOrderBody}</p></>}
      <Link href="/shop" className="button">{t.keepBrowsing}</Link>
    </div>
  );
}
