import { Component, signal, computed, effect } from '@angular/core';

interface LocalFile {
  name: string;
  sizeInBytes: number;
  type: 'text' | 'image' | 'document';
}

export const initialFiles: LocalFile[] = [
  { name: 'notes.txt', sizeInBytes: 2048, type: 'text' },
  { name: 'diagram.png', sizeInBytes: 512000, type: 'image' },
  { name: 'report.docx', sizeInBytes: 87000, type: 'document' },
];

@Component({
  selector: 'app-signals-basics-view',
  imports: [],
  templateUrl: './signals-basics-view.html',
  styles: ``,
})
export class SignalsBasicsView {
  // 1. Create a Writable Signal for the file content
  fileContent = signal<string>('');

  // 2. Create a Computed signal to derive the word count
  // This updates automatically whenever fileContent changes.
  wordCount = computed(() => {
    const text = this.fileContent().trim();
    return text ? text.split(/\s+/).length : 0;
  });
  // Another computed signal for status
  status = computed(() => (this.wordCount() > 10 ? 'Large File' : 'Small File'));

  constructor() {
    // 3. Create an Effect to log activity (Side Effect)
    effect(() => {
      console.log(`File content updated. New word count: ${this.wordCount()}`);
    });
  }

  updateContent(event: Event) {
    const input = event.target as HTMLTextAreaElement;
    // Updating the signal value
    this.fileContent.set(input.value);
  }

  resetFile() {
    // Resetting the signal value
    this.fileContent.set('');
  }
}
