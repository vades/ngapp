import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./views/login/login-page').then((m) => m.LoginPage),
  },
];
