import { Routes } from '@angular/router';

export const PROUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/product-list/product-list-page').then((m) => m.ProductListPage),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/product-create/product-create-page').then((m) => m.ProductCreatePage),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/product-update/product-update-page').then((m) => m.ProductUpdatePage),
  },
];
