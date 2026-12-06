import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api, Category, CategoryInput, explain } from '../api';

type Row = { id: number | null; input: CategoryInput };

@Component({
  imports: [FormsModule],
  template: `
    <div class="title"><h1>Categories</h1><button type="button" class="primary" [disabled]="adding()" (click)="add()">Add category</button></div>
    <p>If Tunisian or English is left empty, the store shows the French. The home page and menu link to bagues, boucles, colliers and packs, so keep those four web addresses.</p>
    <p role="status" class="success">{{ message() }}</p>
    <p role="alert" class="error">{{ error() }}</p>
    @for (row of rows(); track row) {
      <form class="category" (ngSubmit)="save(row)" [attr.aria-label]="row.input.name || 'New category'">
        <label>Name in French <input name="name" lang="fr" maxlength="80" [(ngModel)]="row.input.name" /></label>
        <label>Name in Tunisian <input name="nameTn" lang="ar" dir="rtl" maxlength="80" [(ngModel)]="row.input.nameTn" /></label>
        <label>Name in English <input name="nameEn" lang="en" maxlength="80" [(ngModel)]="row.input.nameEn" /></label>
        <label>Line in French <input name="tagline" lang="fr" maxlength="200" [(ngModel)]="row.input.tagline" /></label>
        <label>Line in Tunisian <input name="taglineTn" lang="ar" dir="rtl" maxlength="200" [(ngModel)]="row.input.taglineTn" /></label>
        <label>Line in English <input name="taglineEn" lang="en" maxlength="200" [(ngModel)]="row.input.taglineEn" /></label>
        <label>Web address <input name="slug" maxlength="80" placeholder="Made from the name" [(ngModel)]="row.input.slug" /></label>
        <label>Position <input name="position" type="number" step="1" [(ngModel)]="row.input.position" /></label>
        <div class="actions">
          <button [disabled]="busy()">Save</button>
          <button type="button" class="danger" [disabled]="busy()" (click)="remove(row)">{{ row.id ? 'Delete' : 'Discard' }}</button>
        </div>
      </form>
    }
  `,
})
export class Categories {
  private readonly api = inject(Api);
  readonly rows = signal<Row[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  readonly adding = () => this.rows().some((r) => r.id === null);

  constructor() {
    this.api.categories().then((all) => this.rows.set(all.map(toRow)), (e) => this.error.set(explain(e).message));
  }

  add() {
    const last = Math.max(-1, ...this.rows().map((r) => r.input.position));
    this.rows.update((rows) => [...rows, { id: null, input: { name: '', nameTn: '', nameEn: '', slug: '', tagline: '', taglineTn: '', taglineEn: '', position: last + 1 } }]);
  }

  save(row: Row) {
    return this.run(async () => {
      const saved = toRow(await this.api.saveCategory(row.id, { ...row.input, position: row.input.position ?? 0 }));
      this.rows.update((rows) => rows.map((r) => (r === row ? saved : r)));
      this.message.set(`${saved.input.name} saved.`);
    });
  }

  remove(row: Row) {
    const drop = () => this.rows.update((rows) => rows.filter((r) => r !== row));
    if (row.id === null) return drop();
    if (!confirm(`Delete the category ${row.input.name}? This can't be undone.`)) return;
    const id = row.id;
    return this.run(async () => {
      await this.api.deleteCategory(id);
      drop();
      this.message.set(`${row.input.name} deleted.`);
    });
  }

  private async run(work: () => Promise<void>) {
    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    try {
      await work();
    } catch (e) {
      const { message, fields } = explain(e);
      this.error.set(Object.values(fields).join(' ') || message);
    }
    this.busy.set(false);
  }
}

const toRow = ({ id, ...input }: Category): Row => ({ id, input });
