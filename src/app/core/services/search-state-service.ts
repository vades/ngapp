import { Service, signal } from '@angular/core';

@Service()
export class SearchStateService {
  // Simple local signal
  private searchQuery = signal<string>('');

  get query() {
    return this.searchQuery();
  }

  updateQuery(val: string) {
    this.searchQuery.set(val);
  }
}
