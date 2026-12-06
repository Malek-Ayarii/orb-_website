import { Pipe, PipeTransform } from '@angular/core';

const format = new Intl.NumberFormat('fr-TN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

@Pipe({ name: 'dinar' })
export class Dinar implements PipeTransform {
  transform = (amount: number) => `${format.format(amount)}\u00a0DT`;
}
