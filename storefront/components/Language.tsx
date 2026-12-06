"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, useTransition } from "react";
import { LANGS, LANG_LABEL, dictionary, type Lang } from "@/lib/i18n";

const Current = createContext<Lang>("fr");

export function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Current value={lang}>{children}</Current>;
}

export function useLang() {
  const lang = useContext(Current);
  const t = useMemo(() => dictionary(lang), [lang]);
  return { lang, t };
}

function remember(lang: Lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitch() {
  const current = useContext(Current);
  const router = useRouter();
  const [pending, start] = useTransition();
  const pick = (lang: Lang) => {
    remember(lang);
    start(() => router.refresh());
  };
  return (
    <div role="group" aria-label="Langue / Language / اللغة" className="langs" aria-busy={pending}>
      {LANGS.map((lang) => (
        <button key={lang} type="button" lang={lang === "tn" ? "ar" : lang} aria-pressed={lang === current} onClick={() => pick(lang)}>{LANG_LABEL[lang]}</button>
      ))}
    </div>
  );
}
