import { Routes } from '@angular/router';

export const MODULES_ROUTES: Routes = [
  {
    path: '',
    loadChildren: () => import('./dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'contents',
    loadChildren: () => import('./contents/contents.routes').then((m) => m.CONTENTS_ROUTES),
  },
  {
    path: 'playground',
    loadChildren: () => import('./playground/playground.routes').then((m) => m.PLAYGROUND_ROUTES),
  },
];
