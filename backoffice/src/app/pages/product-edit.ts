import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, Category, Product, ProductInput, explain } from '../api';

const TAGS = [
  ['new', 'New badge'], ['her', 'Gifts for her'], ['him', 'Gifts for him'], ['hearts', 'Hearts'],
  ['hoops', 'Hoops'], ['layering', 'Layering'], ['initials', 'Initials'], ['pair', 'Pair: a size for each ring'],
];
const blank = (): ProductInput => ({
  version: null, name: '', slug: '', description: '', categoryId: null, price: null, compareAtPrice: null,
  metal: 'Argent 925', gemstone: 'None', stock: 0, featured: false, active: true, images: [], sizes: [], tags: [],
  nameTn: '', nameEn: '', descriptionTn: '', descriptionEn: '',
});

@Component({
  imports: [FormsModule, RouterLink],
  template: `
    <a routerLink="/products">All products</a>
    @if (model(); as m) {
      <form (ngSubmit)="save(m)" novalidate>
        <div class="title">
          <h1>{{ productId ? savedName() : 'New product' }}</h1>
          <div class="actions">
            @if (productId) { <button type="button" class="danger" [disabled]="busy()" (click)="remove()">Delete</button> }
            <button class="primary" [disabled]="busy()">Save product</button>
          </div>
        </div>
        <p role="status" class="success">{{ saved() ? 'Saved.' : '' }}</p>
        <p role="alert" class="error">{{ error() }}</p>
        <div class="columns">
          <section class="form">
            <div class="row">
              <label>Name in French <input name="name" lang="fr" maxlength="120" [(ngModel)]="m.name" /> <span class="error">{{ fields()['name'] }}</span></label>
              <label>Name in Arabic <input name="nameTn" lang="ar" dir="rtl" maxlength="120" [(ngModel)]="m.nameTn" /> <span class="error">{{ fields()['nameTn'] }}</span></label>
              <label>Name in English <input name="nameEn" lang="en" maxlength="120" [(ngModel)]="m.nameEn" /> <span class="error">{{ fields()['nameEn'] }}</span></label>
            </div>
            <label>Description in French <textarea name="description" lang="fr" rows="3" maxlength="4000" [(ngModel)]="m.description"></textarea> <span class="error">{{ fields()['description'] }}</span></label>
            <label>Description in Arabic <textarea name="descriptionTn" lang="ar" dir="rtl" rows="3" maxlength="4000" [(ngModel)]="m.descriptionTn"></textarea> <span class="error">{{ fields()['descriptionTn'] }}</span></label>
            <label>Description in English <textarea name="descriptionEn" lang="en" rows="3" maxlength="4000" [(ngModel)]="m.descriptionEn"></textarea> <span class="error">{{ fields()['descriptionEn'] }}</span></label>
            <p class="hint">If Arabic or English is left empty, the store shows the French.</p>
            <div class="row">
              <label>Price in DT <input name="price" type="number" min="0" step="0.01" [(ngModel)]="m.price" /> <span class="error">{{ fields()['price'] }}</span></label>
              <label>Price before the offer <input name="compareAtPrice" type="number" min="0" step="0.01" [(ngModel)]="m.compareAtPrice" /> <span class="error">{{ fields()['compareAtPrice'] }}</span></label>
              <label>Stock <input name="stock" type="number" min="0" step="1" [(ngModel)]="m.stock" /> <span class="error">{{ fields()['stock'] }}</span></label>
            </div>
            <div class="row">
              <label>Category
                <select name="categoryId" [(ngModel)]="m.categoryId">
                  <option [ngValue]="null">Choose one</option>
                  @for (c of categories(); track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
                </select>
                <span class="error">{{ fields()['categoryId'] }}</span>
              </label>
              <label>Metal <input name="metal" maxlength="60" list="metals" [(ngModel)]="m.metal" /> <span class="error">{{ fields()['metal'] }}</span></label>
              <label>Stone <input name="gemstone" maxlength="60" list="stones" [(ngModel)]="m.gemstone" /> <span class="error">{{ fields()['gemstone'] }}</span></label>
            </div>
            <datalist id="metals"><option value="Argent 925"></option><option value="Argent doré"></option></datalist>
            <datalist id="stones"><option value="None"></option><option value="Zircon"></option><option value="Perle"></option></datalist>
            <label>Sizes, separated by commas <input name="sizes" placeholder="Leave empty if it has no sizes" [(ngModel)]="sizes" /></label>
            <label>Web address <input name="slug" maxlength="120" placeholder="Made from the name if left empty" [(ngModel)]="m.slug" /> <span class="error">{{ fields()['slug'] }}</span></label>
            <fieldset>
              <legend>Where it appears</legend>
              @for (tag of tags; track tag[0]) {
                <label class="check"><input type="checkbox" [name]="tag[0]" [checked]="m.tags.includes(tag[0])" (change)="toggle(m, tag[0])" /> {{ tag[1] }}</label>
              }
            </fieldset>
            <label class="check"><input type="checkbox" name="active" [(ngModel)]="m.active" /> Show in the store</label>
            <label class="check"><input type="checkbox" name="featured" [(ngModel)]="m.featured" /> Put first in lists</label>
          </section>
          <section>
            <h2>Images</h2>
            <p>The first image is the one shown in lists.</p>
            <ul class="images">
              @for (image of m.images; track image; let i = $index) {
                <li>
                  <img [src]="image" [alt]="'Image ' + (i + 1)" />
                  <div>
                    @if (i > 0) { <button type="button" (click)="makeFirst(m, i)">Make first</button> }
                    <button type="button" (click)="m.images.splice(i, 1)" [attr.aria-label]="'Remove image ' + (i + 1)">Remove</button>
                  </div>
                </li>
              }
            </ul>
            <label>Add images <input type="file" accept="image/jpeg,image/png,image/webp" multiple [disabled]="busy()" (change)="upload(m, $event)" /></label>
            <p>JPG, PNG or WebP, up to 8 MB each. Save the product to keep them.</p>
            <span class="error">{{ fields()['images'] }}</span>
          </section>
        </div>
      </form>
    } @else { <p role="alert" class="error">{{ error() }}</p> }
  `,
})
export class ProductEdit implements OnInit {
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  readonly id = input.required<string>();
  readonly model = signal<ProductInput | null>(null);
  readonly categories = signal<Category[]>([]);
  readonly savedName = signal('');
  readonly fields = signal<Record<string, string>>({});
  readonly error = signal('');
  readonly saved = signal(false);
  readonly busy = signal(false);
  productId: number | null = null;
  readonly tags = TAGS;
  sizes = '';

  async ngOnInit() {
    try {
      const [categories, product] = await Promise.all([this.api.categories(), this.id() === 'new' ? null : this.api.product(this.id())]);
      this.categories.set(categories);
      if (product) this.show(product);
      else this.model.set(blank());
    } catch (e) {
      this.error.set(explain(e).message);
    }
  }

  private show({ id, category, ...rest }: Product) {
    this.productId = id;
    this.savedName.set(rest.name);
    this.sizes = rest.sizes.join(', ');
    this.model.set({ ...rest, images: [...rest.images], tags: [...rest.tags], categoryId: category.id });
  }

  toggle(model: ProductInput, tag: string) {
    model.tags = model.tags.includes(tag) ? model.tags.filter((t) => t !== tag) : [...model.tags, tag];
  }

  makeFirst(model: ProductInput, index: number) {
    model.images.unshift(...model.images.splice(index, 1));
  }

  async upload(model: ProductInput, event: Event) {
    const field = event.target as HTMLInputElement;
    this.busy.set(true);
    this.error.set('');
    try {
      for (const file of Array.from(field.files ?? [])) model.images.push((await this.api.upload(file)).url);
    } catch (e) {
      this.error.set(explain(e).message);
    }
    field.value = '';
    this.busy.set(false);
  }

  async save(model: ProductInput) {
    this.saved.set(false);
    this.error.set('');
    this.fields.set({});
    if (model.stock === null || !Number.isInteger(model.stock)) {
      this.fields.set({ stock: 'Enter a whole number.' });
      return this.error.set('Check the highlighted fields.');
    }
    this.busy.set(true);
    const sizes = [...new Set(this.sizes.split(',').map((s) => s.trim()).filter(Boolean))];
    try {
      const creating = this.productId === null;
      const product = await this.api.saveProduct(this.productId, { ...model, sizes });
      this.show(product);
      this.saved.set(true);
      if (creating) await this.router.navigate(['/products', product.id], { replaceUrl: true });
    } catch (e) {
      const { message, fields } = explain(e);
      this.error.set(message);
      this.fields.set(fields);
    }
    this.busy.set(false);
  }

  async remove() {
    if (this.productId === null || !confirm(`Delete ${this.savedName()}? Past orders keep their details. This can't be undone.`)) return;
    this.busy.set(true);
    try {
      await this.api.deleteProduct(this.productId);
      await this.router.navigateByUrl('/products');
    } catch (e) {
      this.error.set(explain(e).message);
    }
    this.busy.set(false);
  }
}
