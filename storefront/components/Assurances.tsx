"use client";

import { fill, money } from "@/lib/i18n";
import { Icon } from "./Icon";
import { useLang } from "./Language";
import type { DeliveryTerms } from "./Totals";

/** What every order carries, said where the buyer decides: pay on delivery, the box and card, and the delivery terms. */
export function Assurances({ terms }: { terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const h = t.home;
  const values = { free: money(terms.freeDeliveryFrom, lang), fee: money(terms.deliveryFee, lang), months: "" };
  return (
    <ul className="assure">
      <li><Icon name="cash" size={16} /><span>{fill(h.terms[0][0], values)}. {fill(h.terms[0][1], values)}</span></li>
      <li><Icon name="box" size={16} /><span>{h.boxCard}</span></li>
      <li><Icon name="parcel" size={16} /><span>{fill(h.terms[1][0], values)}. {fill(h.terms[1][1], values)}</span></li>
    </ul>
  );
}
