import { Service, signal, computed } from '@angular/core';

type FileState = {
  files: string[];
  isLoading: boolean;
  lastUpdated: Date | null;
};

@Service()
export class FileStoreService {
  // 1. Private state using a Signal
  private state = signal<FileState>({
    files: [],
    isLoading: false,
    lastUpdated: null,
  });

  // 2. Public read-only selectors (Computed signals)
  readonly files = computed(() => this.state().files);
  readonly fileCount = computed(() => this.state().files.length);
  readonly isLoading = computed(() => this.state().isLoading);

  // 3. Methods to update state (Simulating local file processing)
  loadLocalFiles() {
    this.state.update((s) => ({ ...s, isLoading: true }));

    // Simulating a local "read" process
    const mockLocalData = ['config.json', 'index.html', 'styles.css'];

    setTimeout(() => {
      this.state.set({
        files: mockLocalData,
        isLoading: false,
        lastUpdated: new Date(),
      });
    }, 1000);
  }
}
