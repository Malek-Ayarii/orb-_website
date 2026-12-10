import { Routes } from '@angular/router';
import { signedIn } from './auth';

export const routes: Routes = [
  { path: 'login', title: 'Sign in | Orbelle', loadComponent: () => import('./pages/login').then((m) => m.Login) },
  {
    path: '',
    canActivate: [signedIn],
    loadComponent: () => import('./pages/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', title: 'Overview | Orbelle', loadComponent: () => import('./pages/overview').then((m) => m.Overview) },
      { path: 'orders', title: 'Orders | Orbelle', loadComponent: () => import('./pages/orders').then((m) => m.Orders) },
      { path: 'orders/:id', title: 'Order | Orbelle', loadComponent: () => import('./pages/order-detail').then((m) => m.OrderDetail) },
      { path: 'products', title: 'Products | Orbelle', loadComponent: () => import('./pages/products').then((m) => m.Products) },
      { path: 'products/:id', title: 'Product | Orbelle', loadComponent: () => import('./pages/product-edit').then((m) => m.ProductEdit) },
      { path: 'categories', title: 'Categories | Orbelle', loadComponent: () => import('./pages/categories').then((m) => m.Categories) },
      { path: 'subscribers', title: 'Subscribers | Orbelle', loadComponent: () => import('./pages/subscribers').then((m) => m.Subscribers) },
      { path: 'settings', title: 'Settings | Orbelle', loadComponent: () => import('./pages/settings').then((m) => m.StoreSettings) },
    ],
  },
  { path: '**', redirectTo: '' },
];
