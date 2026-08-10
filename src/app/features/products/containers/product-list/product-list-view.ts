import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ProductStore } from '@features/products/store';
import { CurrencyPipe, DatePipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-product-list-view',
  imports: [CurrencyPipe, DatePipe, JsonPipe],
  templateUrl: './product-list-view.html',
  styles: ``,
})
export class ProductListView implements OnInit {
  // Inject the store
  protected readonly store = inject(ProductStore);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    // 1. Fetch data
    this.store.loadAll();
    // 2. Clean up state when user leaves the component
    this.destroyRef.onDestroy(() => {
      this.store.reset();
    });
  }
}
