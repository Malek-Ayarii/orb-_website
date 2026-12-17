"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bagCount, useBag, useWishlist } from "@/lib/store";
import { Icon, type IconName } from "./Icon";
import { useLang } from "./Language";

/** The phone's way around the store: shown under 760px wide, see .tabbar in globals.css. */
export function TabBar() {
  const { t } = useLang();
  const path = usePathname();
  const count = bagCount(useBag());
  const wishes = useWishlist().length;
  // Checkout keeps only the way back to the bag, as the header does.
  if (path === "/checkout") return null;
  const b = t.home.bar;

  const tab = (href: string, icon: IconName, label: string, badge = 0) => (
    <Link href={href} aria-current={path === href ? "page" : undefined}>
      <span className="tabbar-icon"><Icon name={icon} />{badge > 0 && <span className="count" aria-hidden="true">{badge}</span>}</span>
      <span>{label}</span>
      {badge > 0 && <span className="visually-hidden"> ({badge})</span>}
    </Link>
  );

  // The search field is in the header: bring it into view and open the keyboard on it.
  const search = () => {
    const field = document.getElementById("site-search");
    field?.scrollIntoView({ block: "center" });
    field?.focus({ preventScroll: true });
  };

  return (
    <nav className="tabbar" aria-label={b.label}>
      {tab("/shop", "shop", b.shop)}
      <button type="button" onClick={search}><span className="tabbar-icon"><Icon name="search" /></span><span>{b.search}</span></button>
      {tab("/wishlist", "heart", t.home.fav, wishes)}
      {tab("/suivi", "parcel", b.track)}
      {tab("/bag", "bag", t.home.cart, count)}
    </nav>
  );
}
