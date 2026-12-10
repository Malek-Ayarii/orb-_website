"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/components/Language";
import { ProductCard } from "@/components/ProductCard";
import { useWishlist } from "@/lib/store";
import type { Product } from "@/lib/types";

export default function Wishlist() {
  const { t } = useLang();
  const slugs = useWishlist();
  const [products, setProducts] = useState<Record<string, Product | null>>({});

  useEffect(() => {
    let current = true;
    Promise.all(slugs.map(async (slug) => {
      const response = await fetch(`/api/products/${slug}`).catch(() => null);
      return [slug, response?.ok ? ((await response.json()) as Product) : null] as const;
    })).then((entries) => { if (current) setProducts(Object.fromEntries(entries)); });
    return () => { current = false; };
  }, [slugs]);

  const loaded = slugs.every((slug) => slug in products);
  const shown = slugs.flatMap((slug) => products[slug] ?? []);
  return (
    <div className="wrap page">
      <title>{`${t.home.fav} | Orbelle`}</title>
      <div className="page-head"><h1>{t.home.fav}</h1></div>
      {shown.length > 0 && <ul className="grid">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</ul>}
      {loaded && shown.length === 0 && (
        <div className="empty"><p>{slugs.length > 0 ? t.wishGone : t.wishEmpty}</p><Link href="/shop" className="button">{t.browse}</Link></div>
      )}
    </div>
  );
}
