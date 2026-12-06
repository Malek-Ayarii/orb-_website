import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Api, Category, Page, Product, explain } from '../api';
import { Dinar } from '../dinar';
import { Pager } from './pager';

@Component({
  imports: [Dinar, FormsModule, RouterLink, Pager],
  template: `
    <div class="title"><h1>Products</h1><a routerLink="/products/new" class="primary">Add product</a></div>
    <form class="toolbar" (ngSubmit)="load(0)">
      <input type="search" name="q" aria-label="Search products" placeholder="Name, metal or stone" [(ngModel)]="q" />
      <select name="category" aria-label="Category" [(ngModel)]="category" (ngModelChange)="load(0)">
        <option value="">All categories</option>
        @for (c of categories(); track c.id) { <option [value]="c.slug">{{ c.name }}</option> }
      </select>
      <button>Search</button>
    </form>
    <p role="alert" class="error">{{ error() }}</p>
    @if (result(); as r) {
      @if (r.items.length) {
        <div class="scroll">
          <table>
            <thead><tr><th>Product</th><th>Category</th><th>Visibility</th><th class="number">Stock</th><th class="number">Price</th></tr></thead>
            <tbody>
              @for (p of r.items; track p.id) {
                <tr>
                  <td><a class="with-image" [routerLink]="['/products', p.id]">@if (p.images[0]; as image) { <img [src]="image" alt="" /> } {{ p.name }}</a></td>
                  <td>{{ p.category.name }}</td>
                  <td>{{ p.active ? 'In store' : 'Hidden' }}</td>
                  <td class="number">{{ p.stock }}</td>
                  <td class="number">{{ p.price | dinar }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else { <p>No products match.</p> }
      <app-pager [page]="r.page" [pages]="r.totalPages" (go)="load($event)" />
    }
  `,
})
export class Products {
  private readonly api = inject(Api);
  private request = 0;
  q = '';
  category = '';
  readonly categories = signal<Category[]>([]);
  readonly result = signal<Page<Product> | null>(null);
  readonly error = signal('');

  constructor() {
    this.api.categories().then((c) => this.categories.set(c), () => {});
    void this.load(0);
  }

  async load(page: number) {
    const request = ++this.request;
    try {
      const result = await this.api.products(this.q, this.category, page);
      if (request !== this.request) return;
      this.result.set(result);
      this.error.set('');
    } catch (e) {
      if (request === this.request) this.error.set(explain(e).message);
    }
  }
}
