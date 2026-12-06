"use client";

import Form from "next/form";
import { useRef } from "react";
import { material } from "@/lib/i18n";
import type { Facets } from "@/lib/types";
import { useLang } from "./Language";

type Props = { facets: Facets; metal: string[]; gemstone: string[]; minPrice: string; maxPrice: string; sort: string; keep: Record<string, string>; total: number };
const SORTS = ["featured", "newest", "price-asc", "price-desc"] as const;

export function Filters({ facets, metal, gemstone, minPrice, maxPrice, sort, keep, total }: Props) {
  const { lang, t } = useLang();
  const form = useRef<HTMLFormElement>(null);
  const apply = () => form.current?.requestSubmit();
  const group = (legend: string, name: string, options: string[], chosen: string[]) =>
    options.length > 1 && (
      <fieldset>
        <legend>{legend}</legend>
        {options.map((option) => (
          <label key={option} className="check">
            <input type="checkbox" name={name} value={option} defaultChecked={chosen.includes(option)} onChange={apply} />
            {material(option, lang)}
          </label>
        ))}
      </fieldset>
    );

  return (
    <Form action="/shop" ref={form} className="filters" scroll={false}>
      {Object.entries(keep).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
      <div className="filters-top">
        <p role="status">{total} {total === 1 || (lang === "tn" && total > 10) ? t.piece : t.pieces}</p>
        <label>{t.sortBy}{" "}
          <select name="sort" defaultValue={sort} onChange={apply}>{SORTS.map((s) => <option key={s} value={s}>{t.sorts[s]}</option>)}</select>
        </label>
      </div>
      <details className="filters-panel" open={metal.length + gemstone.length > 0 || !!minPrice || !!maxPrice}>
        <summary>{t.filter}</summary>
        <div className="filters-groups">
          {group(t.metal, "metal", facets.metals, metal)}
          {group(t.stone, "gemstone", facets.gemstones, gemstone)}
          <fieldset>
            <legend>{t.price} ({t.home.cur})</legend>
            <div className="price-range">
              <input type="number" name="minPrice" min={0} step="any" inputMode="decimal" placeholder={t.from} aria-label={`${t.price}, ${t.from}`} defaultValue={minPrice} />
              <input type="number" name="maxPrice" min={0} step="any" inputMode="decimal" placeholder={t.to} aria-label={`${t.price}, ${t.to}`} defaultValue={maxPrice} />
              <button className="button button-outline">{t.apply}</button>
            </div>
          </fieldset>
        </div>
      </details>
    </Form>
  );
}
