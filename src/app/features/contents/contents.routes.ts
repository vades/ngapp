import { Routes } from '@angular/router';

export const CONTENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./views/index').then((m) => m.Index),
  },
];
