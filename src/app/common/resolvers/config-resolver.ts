import { ResolveFn } from '@angular/router';

export const configResolver: ResolveFn<any> = (route, state) => {
  return {
    appName: 'Modern Angular App',
    version: '22.0.0',
    status: 'Operational',
  };
};
