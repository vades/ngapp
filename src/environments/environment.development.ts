// environment.ts
export const environment = {
  production: false,
  appName: 'NGAPP dev',
  apiEndpoint: 'http://localhost:3000',
  apiPath: {
    products: '/products',
    users: '/users',
    orders: '/orders',
  } as const,
};

export type ApiPathKey = keyof typeof environment.apiPath;
