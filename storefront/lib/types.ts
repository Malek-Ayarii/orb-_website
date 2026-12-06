export type Category = { id: number; slug: string; name: string; tagline: string; nameTn: string; nameEn: string; taglineTn: string; taglineEn: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  nameTn: string;
  nameEn: string;
  description: string;
  descriptionTn: string;
  descriptionEn: string;
  category: Category;
  price: number;
  compareAtPrice: number | null;
  metal: string;
  gemstone: string;
  stock: number;
  images: string[];
  sizes: string[];
  tags: string[];
};

export type ProductPage = { items: Product[]; page: number; totalPages: number; total: number };
export type Facets = { metals: string[]; gemstones: string[] };

/** Edited in the back office, under Settings. */
export type Settings = {
  deliveryFee: number;
  freeDeliveryFrom: number;
  giftLimit: number;
  warrantyMonths: number;
  offerEnds: string | null;
  orderBefore: string | null;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  facebook: string;
};

export type OrderStatus = "NEW" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
export type OrderLine = { productId: number; name: string; image: string | null; size: string | null; unitPrice: number; quantity: number };
export type TrackedOrder = { number: string; status: OrderStatus; total: number; createdAt: string; lines: OrderLine[] };
export type Order = { number: string; delivery: number; total: number; lines: OrderLine[] };
