import { Routes } from '@angular/router';

export const FEATURES_ROUTES: Routes = [
  {
    path: '',
    loadChildren: () => import('./dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'products',
    loadChildren: () => import('./products/products.routes').then((m) => m.PROUCTS_ROUTES),
  },
  {
    path: 'contents',
    loadChildren: () => import('./contents/contents.routes').then((m) => m.CONTENTS_ROUTES),
  },
  {
    path: 'playground',
    loadChildren: () => import('./playground/playground.routes').then((m) => m.PLAYGROUND_ROUTES),
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
];
