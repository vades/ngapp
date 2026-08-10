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
    item: null,
    isLoading: false,
    isLoaded: false,
    hasError: null,
    searchTerm: '',
    selectedId: null,
  };

  readonly state = signalState<ProductState>(this.initialState);

  async loadAll() {
    if (this.state.data().length === 0) {
      this.setIsLoading();
    } else {
      // Just toggle the spinner flag without resetting isLoaded
      patchState(this.state, { isLoading: true });
    }

    try {
      const data = await lastValueFrom(this.apiService.get<Product[]>('products'));

      // Patch both base and custom properties at once
      patchState(this.state, {
        data: data,
      });

      this.setIsLoaded();
    } catch (e) {
      this.setHasError('Failed to load products');
    }
  }

  async loadById(id: string) {
    this.setIsLoading();

    try {
      const item = await lastValueFrom(this.apiService.get<Product>('products', id));

      // Patch both base and custom properties at once
      patchState(this.state, {
        item: item,
      });

      this.setIsLoaded();
    } catch (e) {
      this.setHasError('Failed to load products');
    }
  }

  async getOne(id: number) {
    this.setIsLoading();

    try {
      const products = await lastValueFrom(this.apiService.get<Product[]>('products'));

      // Patch both base and custom properties at once
      patchState(this.state, {
        data: products,
      });

      this.setIsLoaded();
    } catch (e) {
      this.setHasError('Failed to load products');
    }
  }

  async create(product: NewProduct) {
    this.setIsLoading();
    try {
      const newProduct = await lastValueFrom(this.apiService.post<Product>('products', product));

      patchState(this.state, (state) => ({
        data: [...state.data, newProduct],
      }));
      this.setIsLoaded();
    } catch (error) {
      this.setHasError('Could not create product.');
    }
  }

  async update(id: string, product: Product) {
    this.setIsLoading();

    try {
      await lastValueFrom(this.apiService.put<Product>('products', id, product));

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
      await lastValueFrom(this.apiService.delete('products', id));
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
