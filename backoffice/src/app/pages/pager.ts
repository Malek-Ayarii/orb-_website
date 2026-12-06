import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pager',
  template: `
    @if (pages() > 1) {
      <nav class="pager" aria-label="Pages">
        <button type="button" [disabled]="page() === 0" (click)="go.emit(page() - 1)">Previous</button>
        <span>Page {{ page() + 1 }} of {{ pages() }}</span>
        <button type="button" [disabled]="page() + 1 >= pages()" (click)="go.emit(page() + 1)">Next</button>
      </nav>
    }
  `,
})
export class Pager {
  readonly page = input.required<number>();
  readonly pages = input.required<number>();
  readonly go = output<number>();
}
