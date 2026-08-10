import { Component } from '@angular/core';
import { ProductFormView } from '@features/products/containers/product-form/product-form-view';

@Component({
  selector: 'app-product-create-page',
  imports: [ProductFormView],
  templateUrl: './product-create-page.html',
  styles: ``,
})
export class ProductCreatePage {}
