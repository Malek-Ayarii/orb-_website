import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order, STATUS_LABEL } from '../api';
import { Dinar } from '../dinar';

@Component({
  selector: 'app-order-table',
  imports: [RouterLink, Dinar, DatePipe],
  template: `
    <div class="scroll">
      <table>
        <thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Status</th><th class="number">Total</th></tr></thead>
        <tbody>
          @for (order of orders(); track order.id) {
            <tr>
              <td><a [routerLink]="['/orders', order.id]">{{ order.number }}</a></td>
              <td>{{ order.customerName }}</td>
              <td>{{ order.createdAt | date: 'd MMM y, HH:mm' }}</td>
              <td><span class="status" [attr.data-status]="order.status">{{ label[order.status] }}</span></td>
              <td class="number">{{ order.total | dinar }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class OrderTable {
  readonly orders = input.required<Order[]>();
  readonly label = STATUS_LABEL;
}
