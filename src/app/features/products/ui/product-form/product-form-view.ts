import { Component, effect, input, model, output, signal } from '@angular/core';
import { form, FormField, min, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { NewProduct, Product } from '@features/products/models';

@Component({
  selector: 'app-product-form-view',
  imports: [FormField, JsonPipe],
  templateUrl: './product-form-view.html',
  styles: ``,
})
export class ProductFormView {
  // Data Down: Receive the product to edit
  initialProduct = input.required<Product | NewProduct>();

  // Actions Up: Notify parent when valid data is submitted
  submitted = output<Product | NewProduct>();

  // Local State: The writable signal that drives the form

  productModel = signal<Product | NewProduct>({ name: '', price: 0 });

  // FieldTree: Handles binding and validation
  productForm = form(this.productModel, (schema) => {
    required(schema.name);
    min(schema.price, 1);
  });
  constructor() {
    // Sync the input to the local model whenever it changes
    effect(() => {
      this.productModel.set(this.initialProduct());
    });
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.productForm().valid()) {
      // Send the local "working copy" to the parent
      this.submitted.emit(this.productModel());
    }
  }

  resetForm() {
    this.productModel.set({ name: '', price: 0 });
  }
}
