import { inject, Service } from '@angular/core';
import { signalState, patchState } from '@ngrx/signals';
import { Product, ProductState } from '../types/product-type';
import { ApiService } from '@core/services';

@Service()
export class ProductService {
  private apiService = inject(ApiService);

  readonly state = signalState<ProductState>({
    data: [],
    isLoading: false,
    isLoaded: false,
    hasError: null,
  });

  // Helper methods to keep code DRY (Don't Repeat Yourself)
  private setIsLoading() {
    patchState(this.state, { isLoading: true, hasError: null });
  }

  private setIsLoaded() {
    patchState(this.state, { isLoaded: true, hasError: null, isLoading: false });
  }

  private setHasError(message: string) {
    patchState(this.state, { hasError: message, isLoading: false });
  }
}
