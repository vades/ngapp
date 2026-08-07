import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[Request] ${req.method} to ${req.url} at ${new Date().toISOString()}`);
  return next(req);
};
