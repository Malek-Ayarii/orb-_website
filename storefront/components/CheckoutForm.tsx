"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GOVERNORATES, fill, money, nameOf } from "@/lib/i18n";
import { bagCount, bagTotal, clearBag, refreshBag, useBag } from "@/lib/store";
import { Assurances } from "./Assurances";
import { useLang } from "./Language";
import { Totals, type DeliveryTerms } from "./Totals";

const NAMES = ["customerName", "phone", "address", "city", "email", "note", "recipientName", "recipientPhone"] as const;
type Name = (typeof NAMES)[number];
const digits = (value: string | undefined) => (value ?? "").replace(/\D/g, "").length;

export function CheckoutForm({ terms }: { terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const lines = useBag();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Name[]>([]);
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);
  const [elsewhere, setElsewhere] = useState(false);
  useEffect(() => { void refreshBag(); }, []);

  function reject(names: Name[]) {
    setErrors(names);
    (form.current?.elements.namedItem(names[0]) as HTMLElement | null)?.focus();
    setSending(false);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const details = Object.fromEntries(data) as Partial<Record<Name, string>>;
    setProblem("");
    const missing = NAMES.filter((n) => {
      if (n === "phone") return digits(details.phone) < 8;
      if (n === "recipientPhone") return elsewhere && digits(details.recipientPhone) < 8;
      if (n === "recipientName") return elsewhere && !details.recipientName?.trim();
      return ["customerName", "address", "city"].includes(n) && !details[n]?.trim();
    });
    if (missing.length) return reject(missing);
    setErrors([]);
    setSending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...details,
          recipientName: elsewhere ? details.recipientName : null,
          recipientPhone: elsewhere ? details.recipientPhone : null,
          gift: data.get("gift") === "on",
          lines: lines.map(({ productId, size, quantity }) => ({ productId, size, quantity })),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (response.ok) {
        const names = Object.fromEntries(lines.map((l) => [l.productId, nameOf(l, lang)]));
        try { sessionStorage.setItem("orbe-order", JSON.stringify({ ...body, names })); } catch { /* The confirmation page copes without it. */ }
        router.replace("/order");
        clearBag();
        return;
      }
      const wrong = NAMES.filter((n) => body.fields?.[n]);
      if (wrong.length) return reject(wrong);
      setProblem(response.status === 409 ? t.orderConflict : t.orderFailed);
      if (response.status === 409) void refreshBag();
    } catch {
      setProblem(t.orderFailed);
    }
    setSending(false);
  }

  if (lines.length === 0 && !sending) {
    return <div className="wrap page"><div className="page-head"><h1>{t.checkout}</h1></div><div className="empty"><p>{t.cartEmpty}</p><Link href="/shop" className="button">{t.browse}</Link></div></div>;
  }

  const message = (name: Name) => (name === "recipientName" || name === "recipientPhone" ? t.recipientMissing[name] : t.required[name]);
  const props = (name: Name) => ({
    id: name, name, "aria-invalid": errors.includes(name),
    "aria-describedby": [name === "phone" && "phone-hint", errors.includes(name) && `${name}-error`].filter(Boolean).join(" ") || undefined,
    onInput: () => errors.includes(name) && setErrors(errors.filter((n) => n !== name)),
  });
  const error = (name: Name) => errors.includes(name) && <p id={`${name}-error`} className="note note-error">{message(name)}</p>;
  const goods = bagTotal(lines);
  const summary = (
    <>
      <ul>{lines.map((l) => <li key={`${l.productId}-${l.size}`}><span>{l.quantity} × {nameOf(l, lang)}{l.size && `${t.sep}${t.size} ${l.size}`}</span><span>{money(l.price * l.quantity, lang)}</span></li>)}</ul>
      <Totals goods={goods} terms={terms} />
    </>
  );

  return (
    <div className="wrap page">
      <div className="page-head"><h1>{t.checkout}</h1></div>
      <details className="mobile-summary-box">
        <summary className="mobile-summary"><span>{fill(t.summaryToggle, { x: bagCount(lines) })}</span><span className="price">{money(goods + (goods >= terms.freeDeliveryFrom ? 0 : terms.deliveryFee), lang)}</span></summary>
        <div className="summary">{summary}</div>
      </details>
      <form className="split" onSubmit={submit} ref={form} noValidate>
        <div className="checkout-fields">
          <fieldset className="fields">
            <legend>{t.yourDetails}</legend>
            <div className="field field-wide">
              <label htmlFor="customerName">{t.fields.customerName}</label>
              <input {...props("customerName")} autoComplete="name" maxLength={120} />
              {error("customerName")}
            </div>
            <div className="field">
              <label htmlFor="phone">{t.fields.phone}</label>
              <input {...props("phone")} type="tel" autoComplete="tel" maxLength={40} dir="ltr" />
              <p id="phone-hint" className="note">{t.phoneHint}</p>
              {error("phone")}
            </div>
            <div className="field">
              <label htmlFor="email">{t.fields.email}</label>
              <input {...props("email")} type="email" autoComplete="email" maxLength={200} dir="ltr" />
              {error("email")}
            </div>
          </fieldset>
          <fieldset className="fields">
            <legend>{t.deliverTo}</legend>
            <div className="field field-wide">
              <label htmlFor="address">{t.fields.address}</label>
              <input {...props("address")} autoComplete="street-address" maxLength={200} />
              {error("address")}
            </div>
            <div className="field">
              <label htmlFor="city">{t.fields.city}</label>
              <select {...props("city")} defaultValue="" autoComplete="address-level1">
                <option value="" disabled>{t.choose}</option>
                {GOVERNORATES.map(([latin, arabic]) => <option key={latin} value={latin}>{lang === "ar" ? arabic : latin}</option>)}
              </select>
              {error("city")}
            </div>
            <label className="choice field-wide">
              <input type="checkbox" checked={elsewhere} onChange={(e) => setElsewhere(e.target.checked)} />
              <span>{t.otherRecipient}<small>{t.otherRecipientHint}</small></span>
            </label>
            {elsewhere && (
              <>
                <div className="field">
                  <label htmlFor="recipientName">{t.recipientName}</label>
                  <input {...props("recipientName")} maxLength={120} />
                  {error("recipientName")}
                </div>
                <div className="field">
                  <label htmlFor="recipientPhone">{t.recipientPhone}</label>
                  <input {...props("recipientPhone")} type="tel" maxLength={40} dir="ltr" />
                  {error("recipientPhone")}
                </div>
              </>
            )}
          </fieldset>
          <fieldset className="fields">
            <legend>{t.home.boxCard}</legend>
            <label className="choice field-wide">
              <input type="checkbox" name="gift" />
              <span>{t.giftOption}<small>{t.giftOptionHint}</small></span>
            </label>
            <div className="field field-wide">
              <label htmlFor="note">{t.fields.note}</label>
              <textarea {...props("note")} rows={3} maxLength={1000} />
              {error("note")}
            </div>
          </fieldset>
        </div>
        <aside className="summary checkout-summary">
          <h2>{t.yourOrder}</h2>
          <div className="summary-lines">{summary}</div>
          <p className="note">{t.payNote}</p>
          <button className="button" disabled={sending}>{sending ? t.placing : t.placeOrder}</button>
          <p role="alert" className="note note-error">{problem}</p>
          <Assurances terms={terms} />
        </aside>
      </form>
    </div>
  );
}
