"use client";

import Form from "next/form";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { bagCount, useBag, useWishlist } from "@/lib/store";
import { Icon } from "./Icon";
import { useLang } from "./Language";

const NAV = ["/shop?gifts=true", "/shop?tag=new", "/shop?category=bagues", "/shop?category=boucles", "/shop?category=colliers", "/shop?category=packs"];

function NavLinks() {
  const { t } = useLang();
  const path = usePathname();
  const params = useSearchParams();
  const here = path === "/shop" ? `/shop?${params}` : path;
  return t.home.nav.map((label, i) => <Link key={NAV[i]} href={NAV[i]} aria-current={here === NAV[i] ? "page" : undefined}>{label}</Link>);
}

const Logo = () => (
  <Link href="/" className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo/orbelle-horizontal.svg" alt="Orbelle" width={2342} height={577} />
  </Link>
);

export function Header() {
  const { t } = useLang();
  const path = usePathname();
  const count = bagCount(useBag());
  const wishes = useWishlist().length;
  // Checkout keeps only the way back: no nav to wander off through.
  if (path === "/checkout") {
    return <header className="header header-focused wrap"><span /><Logo /><Link href="/bag" className="text-link">{t.backToBag}</Link></header>;
  }
  return (
    <>
      <header className="header wrap">
        <Form action="/shop" className="search" role="search">
          <Icon name="search" size={18} />
          <input id="site-search" type="search" name="q" aria-label={t.home.search} placeholder={t.home.search} required />
        </Form>
        <Logo />
        <div className="header-icons">
          <Link href="/suivi" aria-label={t.track}><Icon name="parcel" /></Link>
          <Link href="/wishlist" aria-label={`${t.home.fav}${wishes ? ` (${wishes})` : ""}`}><Icon name="heart" />{wishes > 0 && <span className="count">{wishes}</span>}</Link>
          <Link href="/bag" aria-label={`${t.home.cart}${count ? ` (${count})` : ""}`}><Icon name="bag" />{count > 0 && <span className="count">{count}</span>}</Link>
        </div>
      </header>
      <nav aria-label={t.menu} className="nav">
        <div className="wrap"><Suspense fallback={null}><NavLinks /></Suspense></div>
      </nav>
    </>
  );
}
