import { Routes } from '@angular/router';

export const PROUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/product-list/product-list-page').then((m) => m.ProductListPage),
  },
];
