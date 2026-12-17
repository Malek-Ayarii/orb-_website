"use client";

import { useSyncExternalStore } from "react";
import type { Product } from "./types";

export type BagLine = {
  productId: number;
  slug: string;
  name: string;
  nameTn: string;
  nameEn: string;
  image: string | null;
  price: number;
  stock: number;
  size: string | null;
  quantity: number;
};

/** A value kept in localStorage and shared by every component and browser tab. */
function persisted<T>(key: string, empty: T) {
  const listeners = new Set<() => void>();
  let raw: string | null = null;
  let value = empty;

  const read = () => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(key);
    } catch {
      return value; // Storage is blocked, so keep the value in memory.
    }
    if (stored !== raw) {
      raw = stored;
      try {
        value = stored ? JSON.parse(stored) : empty;
      } catch {
        value = empty;
      }
    }
    return value;
  };
  const write = (next: T) => {
    value = next;
    try {
      const text = JSON.stringify(next);
      localStorage.setItem(key, text);
      raw = text;
    } catch {
      // Keep going in memory.
    }
    listeners.forEach((notify) => notify());
  };
  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    window.addEventListener("storage", notify);
    return () => {
      listeners.delete(notify);
      window.removeEventListener("storage", notify);
    };
  };
  const useValue = () => useSyncExternalStore(subscribe, read, () => empty);
  return { read, write, useValue };
}

const bag = persisted<BagLine[]>("orbe-bag-2", []);
const wishlist = persisted<string[]>("orbe-wishlist-2", []);

export const useBag = bag.useValue;
export const useWishlist = wishlist.useValue;

const same = (a: BagLine, productId: number, size: string | null) => a.productId === productId && a.size === size;
export const bagCount = (lines: BagLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0);
export const bagTotal = (lines: BagLine[]) => lines.reduce((sum, line) => sum + line.quantity * line.price, 0);

/** Returns false when the bag already holds all the stock there is. */
export function addToBag(product: Product, size: string | null): boolean {
  const lines = bag.read();
  const held = bagCount(lines.filter((line) => line.productId === product.id));
  if (held >= product.stock) return false;
  const existing = lines.find((line) => same(line, product.id, size));
  bag.write(
    existing
      ? lines.map((line) => (line === existing ? { ...line, quantity: line.quantity + 1, price: product.price, stock: product.stock } : line))
      : [...lines, { productId: product.id, slug: product.slug, name: product.name, nameTn: product.nameTn, nameEn: product.nameEn, image: product.images[0] ?? null, price: product.price, stock: product.stock, size, quantity: 1 }],
  );
  return true;
}

export function setQuantity(target: BagLine, quantity: number) {
  bag.write(bag.read().flatMap((line) => (same(line, target.productId, target.size) ? (quantity > 0 ? [{ ...line, quantity }] : []) : [line])));
}

/** Puts a removed line back where it was, for undo. */
export function restoreLine(line: BagLine, index: number) {
  const lines = bag.read().filter((l) => !same(l, line.productId, line.size));
  bag.write([...lines.slice(0, index), line, ...lines.slice(index)]);
}

export const clearBag = () => bag.write([]);

/** Brings saved prices and stock up to date, so the total shown is the total ordered. */
export async function refreshBag() {
  const slugs = [...new Set(bag.read().map((line) => line.slug))];
  const latest = new Map<string, { price: number; stock: number; name?: string; nameTn?: string; nameEn?: string }>();
  await Promise.all(
    slugs.map(async (slug) => {
      try {
        const response = await fetch(`/api/products/${slug}`);
        if (response.ok) latest.set(slug, await response.json());
        else if (response.status === 404) latest.set(slug, { price: 0, stock: 0 });
      } catch {
        // Offline: leave the line as it was. The server checks again when the order is placed.
      }
    }),
  );
  const lines = bag.read();
  const next = lines.map((line) => {
    const now = latest.get(line.slug);
    return now
      ? {
          ...line,
          price: now.stock > 0 ? now.price : line.price,
          stock: now.stock,
          ...(now.name ? { name: now.name, nameTn: now.nameTn ?? line.nameTn, nameEn: now.nameEn ?? line.nameEn } : {}),
        }
      : line;
  });
  if (JSON.stringify(next) !== JSON.stringify(lines)) bag.write(next);
}

export function toggleWish(slug: string) {
  const saved = wishlist.read();
  wishlist.write(saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug]);
}
