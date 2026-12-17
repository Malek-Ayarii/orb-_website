"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/Language";
import { money } from "@/lib/i18n";
import type { OrderStatus, TrackedOrder } from "@/lib/types";

const STEPS: OrderStatus[] = ["NEW", "CONFIRMED", "SHIPPED", "DELIVERED"];

export default function Track() {
  const { lang, t } = useLang();
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "missing" | "failed">("idle");

  async function look(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setState("busy");
    setOrder(null);
    const response = await fetch("/api/orders/track", { method: "POST", headers: { "Content-Type": "application/json" }, body }).catch(() => null);
    if (response?.ok) setOrder(await response.json());
    setState(response?.ok ? "idle" : response && response.status < 500 ? "missing" : "failed");
  }

  const reached = order ? STEPS.indexOf(order.status) : -1;
  return (
    <div className="wrap page prose">
      <title>{`${t.track} | Orbelle`}</title>
      <h1>{t.track}</h1>
      <p>{t.trackIntro}</p>
      <form onSubmit={look} className="track-form">
        <div className="field"><label htmlFor="number">{t.orderNumber}</label><input id="number" name="number" dir="ltr" maxLength={20} autoComplete="off" required aria-describedby="number-hint" /><p id="number-hint" className="note">{t.trackHint}</p></div>
        <div className="field"><label htmlFor="phone">{t.fields.phone}</label><input id="phone" name="phone" type="tel" dir="ltr" maxLength={40} autoComplete="tel" required /></div>
        <button className="button" disabled={state === "busy"}>{t.trackButton}</button>
        <p role="alert" className="note note-error">{state === "missing" ? <>{t.trackFailed} <Link href="/info/contact">{t.contactUs}</Link></> : state === "failed" ? t.crashedBody : ""}</p>
      </form>
      {order && (
        <section className="summary" aria-live="polite">
          <h2><bdi>{order.number}</bdi></h2>
          <p>{t.status}: <strong>{t.statuses[order.status]}</strong></p>
          {order.status === "CANCELLED" ? (
            <p className="steps-cancelled">{t.statuses.CANCELLED}. <Link href="/info/contact" className="text-link">{t.contactUs}</Link></p>
          ) : (
            <ol className="steps">
              {STEPS.map((step, i) => <li key={step} data-done={i <= reached ? "" : undefined} aria-current={i === reached ? "step" : undefined}>{t.statuses[step]}</li>)}
            </ol>
          )}
          <ul>{order.lines.map((l, i) => <li key={i}><span>{l.quantity} × {l.name}{l.size && `${t.sep}${t.size} ${l.size}`}</span><span>{money(l.unitPrice * l.quantity, lang)}</span></li>)}</ul>
          <p className="total"><span>{t.total}</span><span>{money(order.total, lang)}</span></p>
        </section>
      )}
    </div>
  );
}
