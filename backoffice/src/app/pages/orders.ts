import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Api, Order, Page, STATUSES, STATUS_LABEL, Status, explain } from '../api';
import { OrderTable } from './order-table';
import { Pager } from './pager';

@Component({
  imports: [FormsModule, OrderTable, Pager],
  template: `
    <h1>Orders</h1>
    <form class="toolbar" (ngSubmit)="load(0)">
      <input type="search" name="q" aria-label="Search orders" placeholder="Order number, name or email" [(ngModel)]="q" />
      <select name="status" aria-label="Status" [(ngModel)]="status" (ngModelChange)="load(0)">
        <option value="">All statuses</option>
        @for (s of statuses; track s) { <option [value]="s">{{ label[s] }}</option> }
      </select>
      <button>Search</button>
    </form>
    <p role="alert" class="error">{{ error() }}</p>
    @if (result(); as r) {
      @if (r.items.length) { <app-order-table [orders]="r.items" /> } @else { <p>No orders match.</p> }
      <app-pager [page]="r.page" [pages]="r.totalPages" (go)="load($event)" />
    }
  `,
})
export class Orders {
  private readonly api = inject(Api);
  private request = 0;
  readonly statuses = STATUSES;
  readonly label = STATUS_LABEL;
  q = '';
  status: Status | '' = STATUSES.find((s) => s === inject(ActivatedRoute).snapshot.queryParamMap.get('status')) ?? '';
  readonly result = signal<Page<Order> | null>(null);
  readonly error = signal('');

  constructor() {
    void this.load(0);
  }

  async load(page: number) {
    const request = ++this.request;
    try {
      const result = await this.api.orders(this.q, this.status, page);
      if (request !== this.request) return;
      this.result.set(result);
      this.error.set('');
    } catch (e) {
      if (request === this.request) this.error.set(explain(e).message);
    }
  }
}
