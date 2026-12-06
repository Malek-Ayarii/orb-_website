"use client";

import { fill, money } from "@/lib/i18n";
import type { Settings } from "@/lib/types";
import { useLang } from "./Language";

export type DeliveryTerms = Pick<Settings, "deliveryFee" | "freeDeliveryFrom">;

/** The API works this out again when the order is placed. */
export function Totals({ goods, terms }: { goods: number; terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const free = goods >= terms.freeDeliveryFrom;
  return (
    <>
      <p className="line"><span>{t.subtotal}</span><span>{money(goods, lang)}</span></p>
      <p className="line"><span>{t.delivery}</span><span>{free ? t.free : money(terms.deliveryFee, lang)}</span></p>
      {!free && <p className="note">{fill(t.untilFree, { x: money(terms.freeDeliveryFrom - goods, lang) })}</p>}
      <p className="total"><span>{t.total}</span><span>{money(goods + (free ? 0 : terms.deliveryFee), lang)}</span></p>
    </>
  );
}
