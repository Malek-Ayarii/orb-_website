import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/api";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLang()).t.home.uGift };
}

export default async function Guide() {
  const { t } = await getLang();
  const h = t.home;
  const [her, him, packs] = await Promise.all(["tag=her&size=4", "tag=him&size=4", "category=packs&size=4"].map(getProducts));
  const sections = [
    { title: h.tabs[0], href: "/shop?tag=her", items: her.items },
    { title: h.tabs[1], href: "/shop?tag=him", items: him.items },
    { title: h.promos[0][1], href: "/shop?category=packs", items: packs.items },
  ];
  return (
    <div className="wrap page">
      <div className="feature">
        <div className="feature-photo photo"><Image src="/photos/guide.webp" alt="" fill preload sizes="(max-width: 960px) 100vw, 680px" /></div>
        <div className="feature-text"><span className="eyebrow">{h.guideEyebrow}</span><h1>{h.guideTitle}</h1><p>{h.guideBody}</p></div>
      </div>
      {sections.filter((s) => s.items.length > 0).map((s) => (
        <section key={s.href} className="block">
          <div className="rail-head"><h2>{s.title}</h2><Link href={s.href} className="text-link">{h.shop}</Link></div>
          <ul className="grid">{s.items.map((p) => <ProductCard key={p.id} product={p} />)}</ul>
        </section>
      ))}
    </div>
  );
}
