import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, Order, STATUS_LABEL, Status, explain } from '../api';
import { Dinar } from '../dinar';

const ACTION: Record<Status, string> = { NEW: 'Reopen', CONFIRMED: 'Confirm order', SHIPPED: 'Mark as shipped', DELIVERED: 'Mark as delivered', CANCELLED: 'Cancel order' };

@Component({
  imports: [Dinar, DatePipe, RouterLink],
  template: `
    <a routerLink="/orders">All orders</a>
    <p role="alert" class="error">{{ error() }}</p>
    @if (order(); as o) {
      <div class="title">
        <div>
          <h1>{{ o.number }}</h1>
          <p><span class="status" [attr.data-status]="o.status">{{ label[o.status] }}</span> Placed {{ o.createdAt | date: 'd MMMM y, HH:mm' }}</p>
        </div>
        <div class="actions">
          @for (s of o.nextStatuses; track s) {
            <button type="button" [class.primary]="s !== 'CANCELLED'" [class.danger]="s === 'CANCELLED'" [disabled]="busy()" (click)="move(o, s)">{{ action[s] }}</button>
          }
        </div>
      </div>
      <div class="columns">
        <section>
          <h2>Items</h2>
          <div class="scroll">
            <table>
              <thead><tr><th>Product</th><th>Size</th><th class="number">Price</th><th class="number">Quantity</th><th class="number">Total</th></tr></thead>
              <tbody>
                @for (l of o.lines; track $index) {
                  <tr>
                    <td><span class="with-image">@if (l.image) { <img [src]="l.image" alt="" /> } {{ l.name }}</span></td>
                    <td>{{ l.size ?? '–' }}</td>
                    <td class="number">{{ l.unitPrice | dinar }}</td>
                    <td class="number">{{ l.quantity }}</td>
                    <td class="number">{{ l.unitPrice * l.quantity | dinar }}</td>
                  </tr>
                }
              </tbody>
              <tfoot><tr class="minor"><td colspan="4">Delivery</td><td class="number">{{ o.delivery ? (o.delivery | dinar) : 'Free' }}</td></tr><tr><th colspan="4">Total</th><td class="number">{{ o.total | dinar }}</td></tr></tfoot>
            </table>
          </div>
        </section>
        <section>
          <h2>Customer</h2>
          <address>
            {{ o.customerName }}<br />
            <a [href]="'tel:' + o.phone">{{ o.phone }}</a>
            @if (o.email) { <br /><a [href]="'mailto:' + o.email">{{ o.email }}</a> }
          </address>
          <h2>Deliver to</h2>
          @if (o.recipientName) {
            <address>{{ o.recipientName }}<br /><a [href]="'tel:' + o.recipientPhone">{{ o.recipientPhone }}</a></address>
            <p>Someone else receives this parcel and pays on delivery.</p>
          }
          <address>{{ o.address }}<br />{{ o.postalCode }} {{ o.city }}<br />{{ o.country }}</address>
          @if (o.gift) { <h2>Gift</h2> <p>Pack it as a gift: leave every price off the packing slip.</p> }
          @if (o.note) { <h2>{{ o.gift ? 'Card message' : 'Note' }}</h2> <p class="pre">{{ o.note }}</p> }
        </section>
      </div>
    }
  `,
})
export class OrderDetail implements OnInit {
  private readonly api = inject(Api);
  readonly id = input.required<string>();
  readonly order = signal<Order | null>(null);
  readonly error = signal('');
  readonly busy = signal(false);
  readonly label = STATUS_LABEL;
  readonly action = ACTION;

  ngOnInit() {
    this.api.order(this.id()).then((o) => this.order.set(o), (e) => this.error.set(explain(e).message));
  }

  async move(order: Order, status: Status) {
    if (status === 'CANCELLED' && !confirm(`Cancel order ${order.number}? Its items go back into stock. This can't be undone.`)) return;
    this.busy.set(true);
    this.error.set('');
    try {
      this.order.set(await this.api.setStatus(order.id, status));
    } catch (e) {
      this.error.set(explain(e).message);
    }
    this.busy.set(false);
  }
}
