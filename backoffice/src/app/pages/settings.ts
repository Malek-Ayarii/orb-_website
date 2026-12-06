import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api, Settings, explain } from '../api';

@Component({
  imports: [FormsModule],
  template: `
    @if (model(); as m) {
      <form class="settings" (ngSubmit)="save(m)" novalidate>
        <div class="title"><h1>Settings</h1><button class="primary" [disabled]="busy()">Save settings</button></div>
        <p role="status" class="success">{{ saved() ? 'Saved. The store shows the changes now.' : '' }}</p>
        <p role="alert" class="error">{{ error() }}</p>
        <section class="form">
          <h2>Delivery and prices, in DT</h2>
          <div class="row">
            <label>Delivery fee <input name="deliveryFee" type="number" min="0" step="0.5" [(ngModel)]="m.deliveryFee" /> <span class="error">{{ fields()['deliveryFee'] }}</span></label>
            <label>Free delivery from <input name="freeDeliveryFrom" type="number" min="0" step="1" [(ngModel)]="m.freeDeliveryFrom" /> <span class="error">{{ fields()['freeDeliveryFrom'] }}</span></label>
            <label>“Gifts under” limit <input name="giftLimit" type="number" min="0" step="1" [(ngModel)]="m.giftLimit" /> <span class="error">{{ fields()['giftLimit'] }}</span></label>
          </div>
          <div class="row"><label>Warranty, in months <input name="warrantyMonths" type="number" min="0" step="1" [(ngModel)]="m.warrantyMonths" /> <span class="error">{{ fields()['warrantyMonths'] }}</span></label></div>
        </section>
        <section class="form">
          <h2>Banners</h2>
          <p class="hint">Each banner disappears after its date. Leave a date empty to hide its banner.</p>
          <div class="row">
            <label>Launch offer ends on <input name="offerEnds" type="date" [(ngModel)]="m.offerEnds" /></label>
            <label>Order before, for New Year <input name="orderBefore" type="date" [(ngModel)]="m.orderBefore" /></label>
          </div>
        </section>
        <section class="form">
          <h2>Contact</h2>
          <p class="hint">A link left empty doesn't show in the store.</p>
          <label>WhatsApp number, with country code <input name="whatsapp" inputmode="tel" placeholder="216 12 345 678" [(ngModel)]="m.whatsapp" /> <span class="error">{{ fields()['whatsapp'] }}</span></label>
          <label>Instagram link <input name="instagram" type="url" placeholder="https://" [(ngModel)]="m.instagram" /> <span class="error">{{ fields()['instagram'] }}</span></label>
          <label>TikTok link <input name="tiktok" type="url" placeholder="https://" [(ngModel)]="m.tiktok" /> <span class="error">{{ fields()['tiktok'] }}</span></label>
          <label>Facebook link <input name="facebook" type="url" placeholder="https://" [(ngModel)]="m.facebook" /> <span class="error">{{ fields()['facebook'] }}</span></label>
        </section>
      </form>
    } @else { <h1>Settings</h1> <p role="alert" class="error">{{ error() }}</p> }
  `,
})
export class StoreSettings {
  private readonly api = inject(Api);
  readonly model = signal<Settings | null>(null);
  readonly fields = signal<Record<string, string>>({});
  readonly error = signal('');
  readonly saved = signal(false);
  readonly busy = signal(false);

  constructor() {
    this.api.settings().then((s) => this.model.set(s), (e) => this.error.set(explain(e).message));
  }

  async save(m: Settings) {
    this.saved.set(false);
    this.error.set('');
    this.fields.set({});
    if (m.warrantyMonths === null || !Number.isInteger(m.warrantyMonths)) {
      this.fields.set({ warrantyMonths: 'Enter a whole number.' });
      return this.error.set('Check the highlighted fields.');
    }
    this.busy.set(true);
    try {
      this.model.set(await this.api.saveSettings({
        ...m,
        offerEnds: m.offerEnds || null,
        orderBefore: m.orderBefore || null,
        whatsapp: m.whatsapp.replace(/[\s+().-]/g, ''),
        instagram: m.instagram.trim(),
        tiktok: m.tiktok.trim(),
        facebook: m.facebook.trim(),
      }));
      this.saved.set(true);
    } catch (e) {
      const { message, fields } = explain(e);
      this.error.set(message);
      this.fields.set(fields);
    }
    this.busy.set(false);
  }
}
