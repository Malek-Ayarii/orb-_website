import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Icon, type IconName } from "@/components/Icon";
import { Price, ProductCard } from "@/components/ProductCard";
import { Purchase } from "@/components/Purchase";
import { WishButton } from "@/components/WishButton";
import { getProduct, getProducts, getSettings } from "@/lib/api";
import { arabicMonths, descriptionOf, fill, material, money, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ lang, t }, product] = await Promise.all([getLang(), params.then((p) => getProduct(p.slug))]);
  return product ? { title: nameOf(product, lang), description: descriptionOf(product, lang) } : { title: t.notFound };
}

export default async function ProductPage({ params }: Props) {
  const [{ lang, t }, product, settings] = await Promise.all([getLang(), params.then((p) => getProduct(p.slug)), getSettings()]);
  if (!product) notFound();
  const h = t.home;
  const name = nameOf(product, lang);
  // Same category first, then the rest of the collection, so there are always four.
  const [near, all] = await Promise.all([getProducts(`category=${product.category.slug}&size=5`), getProducts("size=12")]);
  const related = [...new Map([...near.items, ...all.items].map((p) => [p.id, p])).values()].filter((p) => p.id !== product.id).slice(0, 4);
  // A warranty of 0 months in the back office means none is promised, so it is left out.
  const promises: [IconName, string][] = [
    ["cash", h.services[0][0]],
    ["truck", h.ticker[0]],
    ...(settings.warrantyMonths > 0 ? [["shield", fill(h.services[2][0], { x: lang === "ar" ? arabicMonths(settings.warrantyMonths) : settings.warrantyMonths })] as [IconName, string]] : []),
    ["star", h.ticker[3]],
  ];

  return (
    <div className="wrap page">
      <nav aria-label={t.menu} className="crumbs">
        <Link href="/shop">{t.allJewelry}</Link> <span aria-hidden="true">/</span> <Link href={`/shop?category=${product.category.slug}`}>{nameOf(product.category, lang)}</Link>
      </nav>
      <div className="product" key={product.id}>
        <Gallery images={product.images} name={name} />
        <div className="product-info">
          <div className="product-title"><h1>{name}</h1><WishButton slug={product.slug} name={name} /></div>
          <Price product={product} />
          {product.compareAtPrice && product.compareAtPrice > product.price && <p className="note">{fill(t.separately, { x: money(product.compareAtPrice, lang) })}</p>}
          <p className="product-text">{descriptionOf(product, lang)}</p>
          <Purchase product={product} />
          {product.stock > 0 && product.stock <= 3 && <p className="note">{fill(t.onlyLeft, { x: product.stock })}</p>}
          <dl className="specs">
            <div><dt>{t.metal}</dt><dd>{material(product.metal, lang)}</dd></div>
            {product.gemstone !== "None" && <div><dt>{t.stone}</dt><dd>{material(product.gemstone, lang)}</dd></div>}
          </dl>
          <ul className="promises">{promises.map(([icon, label]) => <li key={icon}><Icon name={icon} size={20} />{label}</li>)}</ul>
        </div>
      </div>
      {related.length > 0 && (
        <section className="block">
          <div className="rail-head"><h2>{t.youMayLike}</h2></div>
          <ul className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</ul>
        </section>
      )}
    </div>
  );
}
