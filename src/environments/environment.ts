// environment.ts
export const environment = {
  production: true,
  appName: 'NGAPP prod',
  apiEndpoint: 'http://localhost:3000',
  apiPath: {
    products: '/products',
    users: '/users',
    orders: '/orders',
  } as const,
};

export type ApiPathKey = keyof typeof environment.apiPath;
