"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { useLang } from "./Language";
import { ProductCard } from "./ProductCard";

export function GiftRail({ title, her, him }: { title: string; her: Product[]; him: Product[] }) {
  const { t } = useLang();
  const [tab, setTab] = useState(0);
  const lists = [her, him];
  return (
    <>
      <div className="rail-head">
        <h2>{title}</h2>
        <div role="group" aria-label={title} className="tabs">
          {t.home.tabs.map((label, i) => <button key={label} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>{label}</button>)}
        </div>
      </div>
      <ul className="rail" key={tab}>{lists[tab].map((p) => <ProductCard key={p.id} product={p} />)}</ul>
    </>
  );
}
