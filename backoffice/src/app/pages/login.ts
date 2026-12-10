import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { explain } from '../api';
import { Auth } from '../auth';

@Component({
  imports: [FormsModule],
  template: `
    <main class="login">
      <form (ngSubmit)="submit()">
        <p class="logo"><img src="orbelle-vertical.svg" alt="Orbelle" width="1317" height="1018" /></p>
        <h1>Back office</h1>
        <label>Email <input type="email" name="email" autocomplete="username" required [(ngModel)]="email" /></label>
        <label>Password <input type="password" name="password" autocomplete="current-password" required [(ngModel)]="password" /></label>
        <button class="primary" [disabled]="busy()">{{ busy() ? 'Signing in…' : 'Sign in' }}</button>
        <p role="alert" class="error">{{ error() }}</p>
      </form>
    </main>
  `,
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  readonly next = input<string>();
  email = '';
  password = '';
  readonly busy = signal(false);
  readonly error = signal('');

  async submit() {
    if (!this.email.trim() || !this.password) return this.error.set('Enter your email and password.');
    this.busy.set(true);
    this.error.set('');
    try {
      await this.auth.signIn(this.email, this.password);
      const next = this.next();
      await this.router.navigateByUrl(next?.startsWith('/') && !next.startsWith('//') ? next : '/');
    } catch (e) {
      this.error.set(explain(e).message);
    }
    this.busy.set(false);
  }
}
