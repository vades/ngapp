import { Component, input } from '@angular/core';
import { ProductUpdateContainer } from '@features/products/containers/product-update/product-update-container';

@Component({
  selector: 'app-product-update-page',
  imports: [ProductUpdateContainer],
  templateUrl: './product-update-page.html',
  styles: ``,
})
export class ProductUpdatePage {
  id = input.required<string>();
}
