import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Api, Subscriber, explain } from '../api';

@Component({
  imports: [DatePipe],
  template: `
    <h1>Subscribers</h1>
    <p>People who joined Le Cercle Orbelle from the store. The store doesn't send emails itself.</p>
    <p role="alert" class="error">{{ error() }}</p>
    @if (list(); as all) {
      @if (all.length) {
        <div class="toolbar"><button type="button" (click)="copy(all)">{{ copied() ? 'Copied' : 'Copy all addresses' }}</button></div>
        <div class="scroll">
          <table>
            <thead><tr><th>Email</th><th>Language</th><th>Joined</th></tr></thead>
            <tbody>
              @for (s of all; track s.email) { <tr><td>{{ s.email }}</td><td>{{ language[s.language] }}</td><td>{{ s.createdAt | date: 'd MMM y' }}</td></tr> }
            </tbody>
          </table>
        </div>
      } @else { <p>Nobody has joined yet.</p> }
    }
  `,
})
export class Subscribers {
  readonly language: Record<Subscriber['language'], string> = { fr: 'French', ar: 'Arabic', tn: 'Arabic', en: 'English' };
  readonly list = signal<Subscriber[] | null>(null);
  readonly error = signal('');
  readonly copied = signal(false);

  constructor() {
    inject(Api).subscribers().then((s) => this.list.set(s), (e) => this.error.set(explain(e).message));
  }

  async copy(all: Subscriber[]) {
    try {
      await navigator.clipboard.writeText(all.map((s) => s.email).join(', '));
      this.copied.set(true);
    } catch {
      this.error.set("The browser didn't allow copying. Select the addresses in the table instead.");
    }
  }
}
