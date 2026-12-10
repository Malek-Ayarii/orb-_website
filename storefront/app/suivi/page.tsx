"use client";

import { useState } from "react";
import { useLang } from "@/components/Language";
import { money } from "@/lib/i18n";
import type { TrackedOrder } from "@/lib/types";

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

  return (
    <div className="wrap page prose">
      <title>{`${t.track} | Orbelle`}</title>
      <h1>{t.track}</h1>
      <p>{t.trackIntro}</p>
      <form onSubmit={look} className="track-form">
        <div className="field"><label htmlFor="number">{t.orderNumber}</label><input id="number" name="number" placeholder="ORB-" dir="ltr" maxLength={20} autoComplete="off" required /></div>
        <div className="field"><label htmlFor="phone">{t.fields.phone}</label><input id="phone" name="phone" type="tel" dir="ltr" maxLength={40} autoComplete="tel" required /></div>
        <button className="button" disabled={state === "busy"}>{t.trackButton}</button>
        <p role="alert" className="note note-error">{state === "missing" ? t.trackFailed : state === "failed" ? t.crashedBody : ""}</p>
      </form>
      {order && (
        <section className="summary" aria-live="polite">
          <h2><bdi>{order.number}</bdi></h2>
          <p>{t.status}: <strong>{t.statuses[order.status]}</strong></p>
          <ul>{order.lines.map((l, i) => <li key={i}><span>{l.quantity} × {l.name}{l.size && `, ${t.size} ${l.size}`}</span><span>{money(l.unitPrice * l.quantity, lang)}</span></li>)}</ul>
          <p className="total"><span>{t.total}</span><span>{money(order.total, lang)}</span></p>
        </section>
      )}
    </div>
  );
}
