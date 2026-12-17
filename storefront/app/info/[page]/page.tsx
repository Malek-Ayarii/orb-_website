import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getSettings } from "@/lib/api";
import { arabicMonths, fill, money, nameOf, type Lang } from "@/lib/i18n";
import { INFO, WITH_WHATSAPP } from "@/lib/info-copy";
import { getLang } from "@/lib/lang";

type Props = { params: Promise<{ page: string }> };
const find = (page: string, lang: Lang) => (Object.hasOwn(INFO, page) ? INFO[page][lang] : null);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await getLang();
  const { page } = await params;
  return { title: page === "plan" ? t.home.legal[3] : (find(page, lang)?.title ?? t.notFound) };
}

async function SiteMap() {
  const { lang, t } = await getLang();
  const categories = await getCategories();
  return (
    <div className="wrap page prose">
      <h1>{t.home.legal[3]}</h1>
      <ul className="plan">
        <li><Link href="/shop">{t.allJewelry}</Link></li>
        {categories.map((c) => <li key={c.slug}><Link href={`/shop?category=${c.slug}`}>{nameOf(c, lang)}</Link></li>)}
        <li><Link href="/guide">{t.home.uGift}</Link></li>
        <li><Link href="/suivi">{t.track}</Link></li>
        {Object.entries(INFO).map(([slug, page]) => <li key={slug}><Link href={`/info/${slug}`}>{page[lang].title}</Link></li>)}
      </ul>
    </div>
  );
}

export default async function Info({ params }: Props) {
  const { page } = await params;
  if (page === "plan") return <SiteMap />;
  const [{ lang, t }, settings] = await Promise.all([getLang(), getSettings()]);
  const content = find(page, lang);
  if (!content) notFound();
  // A warranty of 0 months means none is promised: its heading and the line after it go.
  const values = { fee: money(settings.deliveryFee, lang), free: money(settings.freeDeliveryFrom, lang), months: lang === "ar" ? arabicMonths(settings.warrantyMonths) : settings.warrantyMonths };
  return (
    <div className="wrap page prose">
      <h1>{content.title}</h1>
      {content.body.filter((_, i, body) => settings.warrantyMonths > 0 || !/\{months\}/.test(body[i]) && !/\{months\}/.test(body[i - 1] ?? "")).map((line) => (line.startsWith("## ") ? <h2 key={line}>{fill(line.slice(3), values)}</h2> : <p key={line}>{fill(line, values)}</p>))}
      {settings.whatsapp && WITH_WHATSAPP.includes(page) && <a href={`https://wa.me/${settings.whatsapp}`} className="button">{t.writeUs}</a>}
    </div>
  );
}
