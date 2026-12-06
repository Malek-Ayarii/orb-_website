"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GOVERNORATES, money, nameOf } from "@/lib/i18n";
import { bagTotal, clearBag, refreshBag, useBag } from "@/lib/store";
import { useLang } from "./Language";
import { Totals, type DeliveryTerms } from "./Totals";

const NAMES = ["customerName", "phone", "address", "city", "email", "note"] as const;
type Name = (typeof NAMES)[number];
const INPUTS: { name: Name; type: string; autoComplete: string; max: number }[] = [
  { name: "customerName", type: "text", autoComplete: "name", max: 120 },
  { name: "phone", type: "tel", autoComplete: "tel", max: 40 },
  { name: "address", type: "text", autoComplete: "street-address", max: 200 },
];

export function CheckoutForm({ terms }: { terms: DeliveryTerms }) {
  const { lang, t } = useLang();
  const lines = useBag();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Name[]>([]);
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);
  useEffect(() => { void refreshBag(); }, []);

  function reject(names: Name[]) {
    setErrors(names);
    (form.current?.elements.namedItem(names[0]) as HTMLElement | null)?.focus();
    setSending(false);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const details = Object.fromEntries(new FormData(event.currentTarget)) as Record<Name, string>;
    setProblem("");
    const missing = NAMES.filter((n) => (n === "phone" ? details.phone.replace(/\D/g, "").length < 8 : ["customerName", "address", "city"].includes(n) && !details[n]?.trim()));
    if (missing.length) return reject(missing);
    setErrors([]);
    setSending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, lines: lines.map(({ productId, size, quantity }) => ({ productId, size, quantity })) }),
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

  const props = (name: Name) => ({
    id: name, name, "aria-invalid": errors.includes(name), "aria-describedby": errors.includes(name) ? `${name}-error` : undefined,
    onInput: () => errors.includes(name) && setErrors(errors.filter((n) => n !== name)),
  });
  const error = (name: Name) => errors.includes(name) && <p id={`${name}-error`} className="note note-error">{t.required[name]}</p>;

  return (
    <div className="wrap page">
      <div className="page-head"><h1>{t.checkout}</h1></div>
      <form className="split" onSubmit={submit} ref={form} noValidate>
        <div className="fields">
          {INPUTS.map(({ name, type, autoComplete, max }) => (
            <div key={name} className={`field field-${name}`}>
              <label htmlFor={name}>{t.fields[name]}</label>
              <input {...props(name)} type={type} autoComplete={autoComplete} maxLength={max} dir={type === "tel" ? "ltr" : undefined} />
              {error(name)}
            </div>
          ))}
          <div className="field">
            <label htmlFor="city">{t.fields.city}</label>
            <select {...props("city")} defaultValue="" autoComplete="address-level1">
              <option value="" disabled>{t.choose}</option>
              {GOVERNORATES.map(([latin, arabic]) => <option key={latin} value={latin}>{lang === "tn" ? arabic : latin}</option>)}
            </select>
            {error("city")}
          </div>
          <div className="field">
            <label htmlFor="email">{t.fields.email}</label>
            <input {...props("email")} type="email" autoComplete="email" maxLength={200} dir="ltr" />
            {error("email")}
          </div>
          <div className="field field-note">
            <label htmlFor="note">{t.fields.note}</label>
            <textarea {...props("note")} rows={3} maxLength={1000} />
            {error("note")}
          </div>
        </div>
        <aside className="summary">
          <h2>{t.yourOrder}</h2>
          <ul>{lines.map((l) => <li key={`${l.productId}-${l.size}`}><span>{l.quantity} × {nameOf(l, lang)}{l.size && `, ${t.size} ${l.size}`}</span><span>{money(l.price * l.quantity, lang)}</span></li>)}</ul>
          <Totals goods={bagTotal(lines)} terms={terms} />
          <p className="note">{t.payNote}</p>
          <button className="button" disabled={sending}>{sending ? t.placing : t.placeOrder}</button>
          <p role="alert" className="note note-error">{problem}</p>
        </aside>
      </form>
    </div>
  );
}
