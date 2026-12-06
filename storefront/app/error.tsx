"use client";

import { useLang } from "@/components/Language";

export default function ErrorPage() {
  const { t } = useLang();
  return <div className="wrap page"><div className="page-head"><h1>{t.crashed}</h1></div><div className="empty"><p>{t.crashedBody}</p><button className="button" onClick={() => window.location.reload()}>{t.reload}</button></div></div>;
}
