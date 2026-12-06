import { Component, computed, input, signal } from '@angular/core';
import { Dinar } from '../dinar';

export type Column = { axis: string; label: string; value: number; orders: number };

/** A round step (1, 2, 2.5 or 5 times a power of ten) that covers the highest value in four lines or fewer. */
function ticks(max: number) {
  const rough = Math.max(max, 1) / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = Math.max(1, [1, 2, 2.5, 5, 10].map((n) => n * power).find((n) => n >= rough)!);
  return Array.from({ length: Math.ceil(Math.max(max, 1) / step) + 1 }, (_, i) => i * step);
}

@Component({
  selector: 'app-column-chart',
  imports: [Dinar],
  template: `
    <div class="chart">
      <div class="chart-y" aria-hidden="true">@for (t of lines(); track t) { <span [style.bottom.%]="(t / top()) * 100">{{ number.format(t) }}</span> }</div>
      <div
        class="chart-plot" tabindex="0" role="group" [attr.aria-label]="title() + '. Use the left and right arrow keys to read each column.'"
        (pointermove)="point($event)" (pointerdown)="point($event)" (pointerleave)="active.set(null)"
        (focus)="active.set(active() ?? columns().length - 1)" (blur)="active.set(null)" (keydown)="key($event)"
      >
        @for (t of lines(); track t) { <i class="chart-line" [style.bottom.%]="(t / top()) * 100"></i> }
        <div class="chart-columns">
          @for (c of columns(); track $index) {
            <span [class.on]="$index === active()"><i [style.height.%]="(c.value / top()) * 100"></i></span>
          }
        </div>
        @if (shown(); as s) {
          <div class="chart-tip" [style.left.%]="s.center" [style.transform]="'translateX(-' + s.center + '%)'">
            <strong>{{ s.column.value | dinar }}</strong><span>{{ s.column.orders }} {{ s.column.orders === 1 ? 'order' : 'orders' }}</span><span>{{ s.column.label }}</span>
          </div>
        }
      </div>
      <div class="chart-x" aria-hidden="true">@for (c of columns(); track $index) { <span>@if ((columns().length - 1 - $index) % every() === 0) { <b [class.extra]="columns().length > 7 && (columns().length - 1 - $index) % (every() * 2) !== 0">{{ c.axis }}</b> }</span> }</div>
    </div>
    <p class="hidden-live" aria-live="polite">@if (shown(); as s) { {{ s.column.label }}: {{ s.column.value | dinar }}, {{ s.column.orders }} orders }</p>
    <details>
      <summary>Show as a table</summary>
      <div class="scroll">
        <table>
          <thead><tr><th>Date</th><th class="number">Orders</th><th class="number">Value</th></tr></thead>
          <tbody>@for (c of columns(); track $index) { <tr><td>{{ c.label }}</td><td class="number">{{ c.orders }}</td><td class="number">{{ c.value | dinar }}</td></tr> }</tbody>
        </table>
      </div>
    </details>
  `,
})
export class ColumnChart {
  readonly title = input.required<string>();
  readonly columns = input.required<Column[]>();
  readonly active = signal<number | null>(null);
  readonly number = new Intl.NumberFormat('fr-TN');
  readonly lines = computed(() => ticks(Math.max(...this.columns().map((c) => c.value))));
  readonly top = computed(() => this.lines().at(-1)!);
  readonly every = computed(() => (this.columns().length > 7 ? Math.ceil(this.columns().length / 6) : 1));
  readonly shown = computed(() => {
    const i = this.active();
    const column = i === null ? undefined : this.columns()[i];
    return column && i !== null ? { column, center: ((i + 0.5) / this.columns().length) * 100 } : null;
  });

  point(event: PointerEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const i = Math.floor(((event.clientX - box.left) / box.width) * this.columns().length);
    this.active.set(Math.min(this.columns().length - 1, Math.max(0, i)));
  }

  key(event: KeyboardEvent) {
    const last = this.columns().length - 1;
    const now = this.active() ?? last;
    const next = ({ ArrowLeft: now - 1, ArrowRight: now + 1, Home: 0, End: last } as Record<string, number>)[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.active.set(Math.min(last, Math.max(0, next)));
  }
}
