"use client";

import { useState } from "react";
import { useLang } from "./Language";

export function Newsletter() {
  const { lang, t } = useLang();
  const [state, setState] = useState<"idle" | "sending" | "joined" | "failed">("idle");

  async function join(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setState("sending");
    const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, language: lang }) }).catch(() => null);
    setState(response?.ok ? "joined" : "failed");
  }

  if (state === "joined") return <p role="status" className="joined">{t.joined}</p>;
  return (
    <form className="newsletter-form" onSubmit={join} noValidate>
      <label>{t.home.nlLabel}<input type="email" name="email" placeholder={t.home.nlPlaceholder} autoComplete="email" dir="ltr" required aria-invalid={state === "failed"} /></label>
      <button className="button" disabled={state === "sending"}>{t.home.nlBtn}</button>
      <p role="alert" className="note note-error">{state === "failed" && t.joinFailed}</p>
    </form>
  );
}
