import { Routes } from '@angular/router';

export const CONTENTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/index').then((m) => m.Index),
  },
];
