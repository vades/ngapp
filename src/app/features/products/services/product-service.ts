import { inject, Service } from '@angular/core';
import { signalState, patchState } from '@ngrx/signals';
import { NewProduct, Product } from '../types/product-type';
import { AppState } from '@shared/types';
import { ApiService, StateService } from '@core/services';
import { lastValueFrom } from 'rxjs';

type ProductExtra = { searchTerm: string; selectedId: number | null };
type ProductState = AppState<Product, ProductExtra>;

@Service()
export class ProductService extends StateService<ProductState> {
  private apiService = inject(ApiService);

  protected readonly initialState: ProductState = {
    data: [],
    isLoading: false,
    isLoaded: false,
    hasError: null,
    searchTerm: '',
    selectedId: null,
  };

  readonly state = signalState<ProductState>(this.initialState);

  async loadProducts() {
    this.setIsLoading();

    try {
      const products = await lastValueFrom(this.apiService.get('/products'));

      // Patch both base and custom properties at once
      patchState(this.state, {
        data: products,
      });

      this.setIsLoaded();
    } catch (e) {
      this.setHasError('Failed to load products');
    }
  }

  async createProduct(product: NewProduct) {
    this.setIsLoading();
    try {
      const newProduct = await lastValueFrom(this.apiService.post('/products', product));

      patchState(this.state, (state) => ({
        data: [...state.data, newProduct],
      }));
      this.setIsLoaded();
    } catch (error) {
      this.setHasError('Could not create product.');
    }
  }

  async updateProduct(product: Product) {
    this.setIsLoading();

    try {
      await lastValueFrom(this.apiService.post('/products', product));

      patchState(this.state, (state) => ({
        data: [...state.data.map((p) => (p.id === product.id ? product : p)), product],
      }));
      this.setIsLoaded();
    } catch (error) {
      this.setHasError('Could not update product.');
    }
  }

  public clearState() {
    this.resetTo({
      data: [],
      searchTerm: '',
      selectedId: null,
    });
  }
}
