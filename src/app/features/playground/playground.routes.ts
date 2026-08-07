import { Routes } from '@angular/router';
import { authGuard } from '@common/guards';
import { configResolver } from '@common/resolvers';

export const PLAYGROUND_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./playground-page').then((m) => m.PlaygroundPage),
    resolve: { config: configResolver },
  },
  {
    path: 'signals',
    loadComponent: () => import('./signals/signals-page').then((m) => m.SignalsPage),
  },
  {
    path: 'change-detection',
    loadComponent: () =>
      import('./change-detection/change-detection-page').then((m) => m.ChangeDetectionPage),
  },
  {
    path: 'http-resource',
    loadComponent: () =>
      import('./http-resource/http-resource-page').then((m) => m.HttpResourcePage),
  },
  {
    path: 'state-management',
    loadComponent: () =>
      import('./state-management/state-management-page').then((m) => m.StateManagementPage),
  },
  {
    path: 'rxjs',
    loadComponent: () => import('./rxjs/rxjs-page').then((m) => m.RxjsPage),
  },
  {
    path: 'deferrable-views',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./deferrable-views/deferrable-views-page').then((m) => m.DeferrableViewsPage),
  },
];
