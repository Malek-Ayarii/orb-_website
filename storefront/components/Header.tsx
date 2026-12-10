"use client";

import Form from "next/form";
import Link from "next/link";
import { bagCount, useBag, useWishlist } from "@/lib/store";
import { Icon } from "./Icon";
import { useLang } from "./Language";

const NAV = ["/shop?sale=true", "/shop?gifts=true", "/shop?tag=new", "/shop?category=bagues", "/shop?category=boucles", "/shop?category=colliers", "/shop?category=packs"];

export function Header() {
  const { t } = useLang();
  const count = bagCount(useBag());
  const wishes = useWishlist().length;
  return (
    <>
      <header className="header wrap">
        <Form action="/shop" className="search" role="search">
          <Icon name="search" size={18} />
          <input type="search" name="q" aria-label={t.home.search} placeholder={t.home.search} required />
        </Form>
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/orbelle-horizontal.svg" alt="Orbelle" width={2342} height={577} />
        </Link>
        <div className="header-icons">
          <Link href="/suivi" aria-label={t.track}><Icon name="account" /></Link>
          <Link href="/wishlist" aria-label={`${t.home.fav}${wishes ? ` (${wishes})` : ""}`}><Icon name="heart" />{wishes > 0 && <span className="count">{wishes}</span>}</Link>
          <Link href="/bag" aria-label={`${t.home.cart}${count ? ` (${count})` : ""}`}><Icon name="bag" />{count > 0 && <span className="count">{count}</span>}</Link>
        </div>
      </header>
      <nav aria-label={t.menu} className="nav">
        <div className="wrap">
          {t.home.nav.map((label, i) => <Link key={NAV[i]} href={NAV[i]} className={i === 0 ? "nav-offer" : undefined}>{label}</Link>)}
        </div>
      </nav>
    </>
  );
}
