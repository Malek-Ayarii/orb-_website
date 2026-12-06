import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type Bar = { label: string; value: number; text: string; link?: unknown[]; query?: Record<string, string> };

/** Every bar prints its own value, so there is no axis or tooltip. */
@Component({
  selector: 'app-bar-list',
  imports: [RouterLink],
  template: `
    <ul class="bars">
      @for (b of bars(); track b.label) {
        <li>
          @if (b.link) { <a [routerLink]="b.link" [queryParams]="b.query">{{ b.label }}</a> } @else { <span>{{ b.label }}</span> }
          <span class="bars-text">{{ b.text }}</span>
          <span class="bars-track" aria-hidden="true"><i [style.width.%]="(b.value / max()) * 100"></i></span>
        </li>
      }
    </ul>
  `,
})
export class BarList {
  readonly bars = input.required<Bar[]>();
  readonly max = computed(() => Math.max(1, ...this.bars().map((b) => b.value)));
}
