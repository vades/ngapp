import { Component, computed, effect, inject, input } from '@angular/core';
import { NewProduct, Product } from '@features/products/models';
import { ProductStore } from '@features/products/store';
import { ProductFormView } from '@features/products/ui/product-form/product-form-view';

@Component({
  selector: 'app-product-update-container',
  imports: [ProductFormView],
  templateUrl: './product-update-container.html',
  styles: ``,
})
export class ProductUpdateContainer {
  // 1. Get the ID from the input
  id = input.required<string>();

  // 2. Inject your Store
  readonly store = inject(ProductStore);

  // 3. Reactive alias to the currently loaded product
  readonly initialProduct = computed(() => this.store.state.item());

  constructor() {
    // 4. Reactive Side Effect: Whenever the ID changes, tell the store to load
    effect(() => {
      this.store.loadById(this.id());
    });
  }

  onProductSave(product: Product | NewProduct) {
    console.log('Parent received data:', product);
    if ('id' in product && product.id != null) {
      this.store.update(this.id(), product);
      return;
    }
  }
}
