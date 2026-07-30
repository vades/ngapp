import { Routes } from '@angular/router';

export const PLAYGROUND_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./playground-page').then((m) => m.PlaygroundPage),
  },
  {
    path: 'signals',
    loadComponent: () => import('./signals/signals-page').then((m) => m.SignalsPage),
  },
];
