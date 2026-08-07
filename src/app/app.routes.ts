import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    loadChildren: () => import('@features/features.routes').then((m) => m.FEATURES_ROUTES),
  },
];
