import { inject, Service } from '@angular/core';
import { signalState, patchState } from '@ngrx/signals';
import { NewProduct, Product } from '../models';
import { AppState } from '@shared/models';
import { ApiService } from '@core/services';
import { BaseStore } from '@shared/store';
import { lastValueFrom } from 'rxjs';

type ProductExtra = { searchTerm: string; selectedId: number | null };
type ProductState = AppState<Product, ProductExtra>;

@Service()
export class ProductStore extends BaseStore<ProductState> {
  private apiService = inject(ApiService);

  protected readonly apiPathKey = 'products';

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
      const products = await lastValueFrom(this.apiService.get<Product[]>(this.buildUrl()));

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
      const newProduct = await lastValueFrom(
        this.apiService.post<Product>(this.buildUrl(), product),
      );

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
      await lastValueFrom(this.apiService.post<Product>(this.buildUrl(product.id), product));

      patchState(this.state, (state) => ({
        data: [...state.data.map((p) => (p.id === product.id ? product : p)), product],
      }));
      this.setIsLoaded();
    } catch (error) {
      this.setHasError('Could not update product.');
    }
  }

  async delete(id: number) {
    this.setIsLoading();
    try {
      await lastValueFrom(this.apiService.delete(this.buildUrl(id)));
      patchState(this.state, (state) => ({
        data: state.data.filter((p) => p.id !== id),
      }));
      this.setIsLoaded();
    } catch (e) {
      this.setHasError('Delete failed');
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
