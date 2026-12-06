import type { Metadata } from "next";
import Link from "next/link";
import { Filters } from "@/components/Filters";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getFacets, getProducts, getSettings } from "@/lib/api";
import { fill, nameOf, taglineOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

type Search = Promise<Record<string, string | string[] | undefined>>;
const list = (value: string | string[] | undefined) => (value === undefined ? [] : Array.isArray(value) ? value : [value]).filter(Boolean);
const number = (value: string) => (/^\d{1,10}(\.\d+)?$/.test(value) ? value : "");
const KEEP = ["category", "q", "sale", "tag", "gifts"] as const;

async function read(searchParams: Search) {
  const params = await searchParams;
  const one = (name: string) => list(params[name])[0] ?? "";
  return {
    category: one("category"), q: one("q"), tag: one("tag"), sale: one("sale") === "true" ? "true" : "", gifts: one("gifts") === "true" ? "true" : "", sort: one("sort") || "featured",
    metal: list(params.metal), gemstone: list(params.gemstone), minPrice: number(one("minPrice")), maxPrice: number(one("maxPrice")),
    page: Math.min(9999, Math.max(0, (parseInt(one("page"), 10) || 1) - 1)),
  };
}
type Query = Awaited<ReturnType<typeof read>>;

async function heading({ category, q, sale, tag, gifts }: Query) {
  const { lang, t } = await getLang();
  if (q) return { title: `${t.resultsFor} « ${q} »`, tagline: "" };
  const found = category ? (await getCategories()).find((c) => c.slug === category) : undefined;
  if (found) return { title: nameOf(found, lang), tagline: taglineOf(found, lang) };
  if (gifts) return { title: fill(t.home.giftsTitle, { x: (await getSettings()).giftLimit }), tagline: "" };
  const tags: Record<string, string> = t.tags;
  if (Object.hasOwn(tags, tag)) return { title: tags[tag], tagline: "" };
  return { title: sale ? t.home.nav[0] : t.allJewelry, tagline: "" };
}

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return { title: (await heading(await read(searchParams))).title };
}

export default async function Shop({ searchParams }: { searchParams: Search }) {
  const { t } = await getLang();
  const query = await read(searchParams);
  const params = new URLSearchParams();
  for (const name of [...KEEP, "minPrice", "maxPrice"] as const) if (query[name]) params.set(name, query[name]);
  query.metal.forEach((m) => params.append("metal", m));
  query.gemstone.forEach((g) => params.append("gemstone", g));
  params.set("sort", query.sort);

  const request = new URLSearchParams(params);
  if (query.gifts) {
    const limit = (await getSettings()).giftLimit;
    request.set("maxPrice", String(Math.min(limit, Number(query.maxPrice || limit))));
  }
  request.set("page", String(query.page));
  request.set("size", "12");
  const [{ title, tagline }, facets, result] = await Promise.all([heading(query), getFacets(query.category), getProducts(request)]);

  const keep = Object.fromEntries(KEEP.filter((name) => query[name]).map((name) => [name, query[name]]));
  const pageLink = (page: number) => {
    const target = new URLSearchParams(params);
    if (page > 0) target.set("page", String(page + 1));
    return `/shop?${target}`;
  };

  return (
    <div className="wrap page">
      <div className="page-head"><h1>{title}</h1>{tagline && <p>{tagline}</p>}</div>
      <Filters key={params.toString()} facets={facets} metal={query.metal} gemstone={query.gemstone} minPrice={query.minPrice} maxPrice={query.maxPrice} sort={query.sort} keep={keep} total={result.total} />
      {result.items.length > 0 ? (
        <ul className="grid">{result.items.map((p, i) => <ProductCard key={p.id} product={p} eager={i < 4} />)}</ul>
      ) : (
        <div className="empty">
          <p>{t.nothing}</p>
          <Link href={`/shop?${new URLSearchParams(query.q ? {} : keep)}`} className="button">{query.q ? t.allJewelry : t.clear}</Link>
        </div>
      )}
      {result.totalPages > 1 && (
        <nav className="pages" aria-label={t.page}>
          {query.page > 0 ? <Link href={pageLink(query.page - 1)} className="text-link">{t.previous}</Link> : <span />}
          <span>{t.page} {query.page + 1} {t.of} {result.totalPages}</span>
          {query.page + 1 < result.totalPages ? <Link href={pageLink(query.page + 1)} className="text-link">{t.next}</Link> : <span />}
        </nav>
      )}
    </div>
  );
}
