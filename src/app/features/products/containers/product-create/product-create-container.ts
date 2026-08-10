import { Component, inject, signal } from '@angular/core';
import { NewProduct } from '../../../products/models';
import { ProductFormView } from '../../ui/product-form/product-form-view';
import { ProductStore } from '../../store';

@Component({
  selector: 'app-product-create-container',
  imports: [ProductFormView],
  templateUrl: './product-create-container.html',
  styles: ``,
})
export class ProductCreateContainer {
  protected readonly store = inject(ProductStore);

  initialProduct = signal<NewProduct>({ name: '', price: 0 });

  onProductSave(product: NewProduct) {
    console.log('Parent received data:', product);
    this.store.create(product);
  }
}
