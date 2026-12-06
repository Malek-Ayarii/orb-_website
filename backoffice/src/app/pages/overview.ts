import { formatDate } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, Dashboard, STATUSES, STATUS_LABEL, Sales, explain } from '../api';
import { Dinar } from '../dinar';
import { Bar, BarList } from './bar-list';
import { Column, ColumnChart } from './column-chart';
import { OrderTable } from './order-table';

const PERIODS = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 84, label: '12 weeks' },
];
const day = (iso: string, format = 'd MMM') => formatDate(iso, format, 'en-US');
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

/** One column a day, or one a week when days would be too thin to read. */
function columns(days: Sales['days']): Column[] {
  if (days.length <= 31) return days.map((d) => ({ ...d, axis: day(d.date, days.length <= 7 ? 'EEE' : 'd MMM'), label: day(d.date, 'EEEE d MMMM') }));
  return Array.from({ length: Math.ceil(days.length / 7) }, (_, i) => {
    const week = days.slice(i * 7, i * 7 + 7);
    return {
      axis: day(week[0].date),
      label: `${day(week[0].date)} to ${day(week[week.length - 1].date)}`,
      value: week.reduce((sum, d) => sum + d.value, 0),
      orders: week.reduce((sum, d) => sum + d.orders, 0),
    };
  });
}

@Component({
  imports: [Dinar, RouterLink, BarList, ColumnChart, OrderTable],
  template: `
    <h1>Overview</h1>
    <p role="alert" class="error">{{ error() }}</p>
    @if (data(); as d) {
      <ul class="todo">
        <li><a routerLink="/orders" [queryParams]="{ status: 'NEW' }"><strong>{{ d.newOrders }}</strong> {{ d.newOrders === 1 ? 'order' : 'orders' }} to confirm</a></li>
        <li><a routerLink="/orders" [queryParams]="{ status: 'CONFIRMED' }"><strong>{{ d.toShip }}</strong> {{ d.toShip === 1 ? 'order' : 'orders' }} to ship</a></li>
        <li><a routerLink="/" fragment="low-stock"><strong>{{ d.lowStockCount }}</strong> {{ d.lowStockCount === 1 ? 'product' : 'products' }} low on stock</a></li>
      </ul>

      <div class="title">
        <h2 class="section">Sales</h2>
        <div class="periods" role="group" aria-label="Period">
          @for (p of periods; track p.days) { <button type="button" [attr.aria-pressed]="p.days === days()" (click)="load(p.days)">{{ p.label }}</button> }
        </div>
      </div>
      <div class="report" [class.loading]="loading()" [attr.aria-busy]="loading()">
        <dl class="tiles">
          @for (t of tiles(); track t.label) {
            <div>
              <dt>{{ t.label }}</dt>
              <dd>{{ t.money ? (t.now | dinar) : t.now }}</dd>
              <dd class="delta" [class.up]="t.change > 0" [class.down]="t.change < 0">{{ t.delta }}</dd>
            </div>
          }
        </dl>
        @if (d.sales.current.orders) {
          <section class="panel">
            <h3>Order value per {{ shownDays() > 31 ? 'week' : 'day' }}, in DT</h3>
            <p class="hint">Includes delivery. Cancelled orders are left out.</p>
            <app-column-chart title="Order value" [columns]="chart()" />
          </section>
        } @else { <p class="panel">No orders in this period yet.</p> }
        <div class="panels">
          @if (products().length) { <section class="panel"><h3>Best sellers</h3><app-bar-list [bars]="products()" /></section> }
          @if (cities().length) { <section class="panel"><h3>Orders by governorate</h3><app-bar-list [bars]="cities()" /></section> }
          @if (statuses().length) { <section class="panel"><h3>Orders by status</h3><app-bar-list [bars]="statuses()" /></section> }
        </div>
      </div>

      <div class="columns">
        <section>
          <h2>Latest orders</h2>
          @if (d.recentOrders.length) { <app-order-table [orders]="d.recentOrders" /> } @else { <p>Orders from the store will show up here.</p> }
        </section>
        <section id="low-stock">
          <h2>Low stock</h2>
          @if (d.lowStock.length) {
            <ul class="stock">
              @for (p of d.lowStock; track p.id) {
                <li><a [routerLink]="['/products', p.id]">{{ p.name }}</a><span>{{ p.stock === 0 ? 'Sold out' : p.stock + ' left' }}</span></li>
              }
            </ul>
          } @else { <p>Everything has more than 3 in stock.</p> }
        </section>
      </div>
    }
  `,
})
export class Overview {
  private readonly api = inject(Api);
  private request = 0;
  readonly periods = PERIODS;
  readonly days = signal(30);
  readonly data = signal<Dashboard | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');

  private readonly sales = computed(() => this.data()?.sales);
  readonly shownDays = computed(() => this.sales()?.days.length ?? 0);
  readonly chart = computed(() => columns(this.sales()?.days ?? []));
  readonly products = computed<Bar[]>(() =>
    (this.sales()?.products ?? []).map((p) => ({ label: p.name, value: p.pieces, text: count(p.pieces, 'piece'), link: ['/products', p.productId] })));
  readonly cities = computed<Bar[]>(() => (this.sales()?.cities ?? []).map((c) => ({ label: c.city, value: c.orders, text: count(c.orders, 'order') })));
  readonly statuses = computed<Bar[]>(() => {
    const s = this.sales()?.statuses;
    if (!s || !STATUSES.some((status) => s[status])) return [];
    return STATUSES.map((status) => ({ label: STATUS_LABEL[status], value: s[status], text: count(s[status], 'order'), link: ['/orders'], query: { status } }));
  });
  readonly tiles = computed(() => {
    const s = this.sales();
    if (!s) return [];
    const average = (t: Sales['current']) => (t.orders ? t.value / t.orders : 0);
    const label = PERIODS.find((p) => p.days === this.shownDays())?.label ?? 'period';
    const tile = (name: string, now: number, before: number, money: boolean) => {
      const change = before ? Math.round((now / before - 1) * 100) : 0;
      const delta = !before ? `None in the previous ${label}` : change === 0 ? `Same as the previous ${label}` : `${change > 0 ? '↑' : '↓'} ${Math.abs(change)}% on the previous ${label}`;
      return { label: name, now, money, change, delta };
    };
    return [
      tile('Order value', s.current.value, s.previous.value, true),
      tile('Orders', s.current.orders, s.previous.orders, false),
      tile('Average order', average(s.current), average(s.previous), true),
      tile('Pieces sold', s.current.pieces, s.previous.pieces, false),
    ];
  });

  constructor() {
    void this.load(30);
  }

  async load(days: number) {
    const request = ++this.request;
    this.days.set(days);
    this.loading.set(true);
    try {
      const data = await this.api.dashboard(days);
      if (request !== this.request) return;
      this.data.set(data);
      this.error.set('');
    } catch (e) {
      if (request !== this.request) return;
      this.error.set(explain(e).message);
      this.days.set(this.shownDays() || days);
    }
    this.loading.set(false);
  }
}
