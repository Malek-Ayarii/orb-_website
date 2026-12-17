"use client";

import { toggleWish, useWishlist } from "@/lib/store";
import { Icon } from "./Icon";
import { useLang } from "./Language";

export function WishButton({ slug, name }: { slug: string; name: string }) {
  const { t } = useLang();
  const saved = useWishlist().includes(slug);
  return (
    <button type="button" className="wish" aria-pressed={saved} aria-label={(saved ? t.unsave : t.save) + name} onClick={() => toggleWish(slug)}>
      <Icon name="heart" size={20} filled={saved} />
    </button>
  );
}
