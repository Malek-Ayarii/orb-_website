import "server-only";
import { cache } from "react";
import type { Category, Facets, Product, ProductPage, Settings } from "./types";

const api = process.env.API_URL ?? "http://localhost:8085";

async function get<T>(path: string): Promise<T | null> {
  const response = await fetch(api + path, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API answered ${response.status} for ${path}`);
  return response.json();
}

const EMPTY: ProductPage = { items: [], page: 0, totalPages: 0, total: 0 };

export const getCategories = cache(async () => (await get<Category[]>("/api/categories")) ?? []);
export const getSettings = cache(async () => {
  const settings = await get<Settings>("/api/settings");
  if (!settings) throw new Error("The API has no store settings");
  return settings;
});
export const getProducts = async (query: URLSearchParams | string) => (await get<ProductPage>(`/api/products?${query}`)) ?? EMPTY;
export const getProduct = cache((slug: string) => get<Product>(`/api/products/${encodeURIComponent(slug)}`));
export const getFacets = async (category: string) =>
  (await get<Facets>(`/api/facets?category=${encodeURIComponent(category)}`)) ?? { metals: [], gemstones: [] };

/** Dates are whole days in Tunis, which is one hour ahead of UTC all year. */
export const endOfDay = (iso: string) => Date.parse(`${iso}T23:59:59+01:00`);
export const isUpcoming = (iso: string | null): iso is string => iso !== null && endOfDay(iso) > Date.now();
