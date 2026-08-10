export type Product = {
  id: number;
  price: number;
  name: string;
  createdAt: string;
  updatedAt: string;
};

// Create a reusable type for POST payloads
export type NewProduct = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
