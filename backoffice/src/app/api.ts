import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/** Names and texts are in French, with Arabic and English versions. An empty version shows the French. */
export type Category = {
  id: number; slug: string; name: string; tagline: string; position: number;
  nameTn: string; nameEn: string; taglineTn: string; taglineEn: string;
};
export type CategoryInput = Omit<Category, 'id'>;

export type Product = {
  id: number; version: number; slug: string; name: string; description: string; category: Category;
  price: number; compareAtPrice: number | null; metal: string; gemstone: string; stock: number;
  featured: boolean; active: boolean; images: string[]; sizes: string[]; tags: string[];
  nameTn: string; nameEn: string; descriptionTn: string; descriptionEn: string;
};
export type ProductInput = Omit<Product, 'id' | 'version' | 'category' | 'price' | 'stock'> & {
  version: number | null; categoryId: number | null; price: number | null; stock: number | null;
};

export const STATUSES = ['NEW', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = { NEW: 'New', CONFIRMED: 'Confirmed', SHIPPED: 'Shipped', DELIVERED: 'Delivered', CANCELLED: 'Cancelled' };

export type Order = {
  id: number; number: string; status: Status; nextStatuses: Status[]; customerName: string; email: string; phone: string;
  address: string; city: string; postalCode: string; country: string; note: string;
  gift: boolean; recipientName: string | null; recipientPhone: string | null; delivery: number; total: number; createdAt: string;
  lines: { productId: number; name: string; image: string | null; size: string | null; unitPrice: number; quantity: number }[];
};
export type Settings = {
  deliveryFee: number | null; freeDeliveryFrom: number | null; giftLimit: number | null; warrantyMonths: number | null;
  offerEnds: string | null; orderBefore: string | null; whatsapp: string; instagram: string; tiktok: string; facebook: string;
};
export type Subscriber = { email: string; language: 'fr' | 'ar' | 'tn' | 'en'; createdAt: string };
export type Totals = { value: number; orders: number; pieces: number };
export type Sales = {
  current: Totals; previous: Totals;
  days: { date: string; value: number; orders: number }[];
  products: { productId: number; name: string; pieces: number; value: number }[];
  cities: { city: string; orders: number }[];
  statuses: Record<Status, number>;
};
export type Dashboard = { newOrders: number; toShip: number; lowStockCount: number; sales: Sales; recentOrders: Order[]; lowStock: Product[] };
export type Page<T> = { items: T[]; page: number; totalPages: number; total: number };

/** What went wrong, in words a person can act on. */
export function explain(error: unknown): { message: string; fields: Record<string, string> } {
  if (error instanceof HttpErrorResponse) {
    if (error.error?.message) return { message: error.error.message, fields: error.error.fields ?? {} };
    if (error.status === 401) return { message: 'Your session ended. Sign in again.', fields: {} };
  }
  return { message: "The server didn't respond as expected. Check that the API is running, then try again.", fields: {} };
}

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);
  private get<T>(url: string, params: Record<string, string | number> = {}) {
    return firstValueFrom(this.http.get<T>(url, { params }));
  }

  dashboard = (days: number) => this.get<Dashboard>('/api/admin/dashboard', { days });

  orders = (q: string, status: Status | '', page: number) =>
    this.get<Page<Order>>('/api/admin/orders', { q, page, ...(status ? { status } : {}) });
  order = (id: string) => this.get<Order>(`/api/admin/orders/${id}`);
  setStatus = (id: number, status: Status) => firstValueFrom(this.http.put<Order>(`/api/admin/orders/${id}/status`, { status }));

  products = (q: string, category: string, page: number) => this.get<Page<Product>>('/api/admin/products', { q, category, page });
  product = (id: string) => this.get<Product>(`/api/admin/products/${id}`);
  saveProduct = (id: number | null, input: ProductInput) =>
    firstValueFrom(id ? this.http.put<Product>(`/api/admin/products/${id}`, input) : this.http.post<Product>('/api/admin/products', input));
  deleteProduct = (id: number) => firstValueFrom(this.http.delete<void>(`/api/admin/products/${id}`));
  upload = (file: File) => {
    const body = new FormData();
    body.append('file', file);
    return firstValueFrom(this.http.post<{ url: string }>('/api/admin/uploads', body));
  };

  categories = () => this.get<Category[]>('/api/categories');
  saveCategory = (id: number | null, input: CategoryInput) =>
    firstValueFrom(id ? this.http.put<Category>(`/api/admin/categories/${id}`, input) : this.http.post<Category>('/api/admin/categories', input));
  settings = () => this.get<Settings>('/api/settings');
  saveSettings = (input: Settings) => firstValueFrom(this.http.put<Settings>('/api/admin/settings', input));
  subscribers = () => this.get<Subscriber[]>('/api/admin/subscribers');

  deleteCategory = (id: number) => firstValueFrom(this.http.delete<void>(`/api/admin/categories/${id}`));
}
