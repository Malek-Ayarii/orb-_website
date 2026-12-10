import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../auth';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="shell">
      <header>
        <a routerLink="/" class="logo"><img src="orbelle-horizontal-white.svg" alt="Orbelle back office, overview" width="2342" height="577" /></a>
        <nav aria-label="Back office">
          <a routerLink="/" routerLinkActive="on" ariaCurrentWhenActive="page" [routerLinkActiveOptions]="{ exact: true }">Overview</a>
          <a routerLink="/orders" routerLinkActive="on" ariaCurrentWhenActive="page">Orders</a>
          <a routerLink="/products" routerLinkActive="on" ariaCurrentWhenActive="page">Products</a>
          <a routerLink="/categories" routerLinkActive="on" ariaCurrentWhenActive="page">Categories</a>
          <a routerLink="/subscribers" routerLinkActive="on" ariaCurrentWhenActive="page">Subscribers</a>
          <a routerLink="/settings" routerLinkActive="on" ariaCurrentWhenActive="page">Settings</a>
        </nav>
        <button type="button" (click)="signOut()">Sign out</button>
      </header>
      <main><router-outlet /></main>
    </div>
  `,
})
export class Shell {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  signOut() {
    this.auth.signOut();
    void this.router.navigateByUrl('/login');
  }
}
