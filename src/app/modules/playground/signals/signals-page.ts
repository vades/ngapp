import { Component, signal, computed, effect } from '@angular/core';
import { SignalsBasicsView } from '@modules/playground/signals/signals-basics-view/signals-basics-view';
import { SignalsModelView } from '@modules/playground/signals/signals-model-view/signals-model-view';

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
  selector: 'app-signals-page',
  imports: [SignalsBasicsView, SignalsModelView],
  templateUrl: './signals-page.html',
  styles: ``,
})
export class SignalsPage {
  allFileNames = signal(['notes.txt', 'diagram.png', 'report.docx', 'notes-backup.txt']);

  // A plain signal — model() on the child keeps it in sync automatically.
  query = signal('');

  matchingFileNames = computed(() =>
    this.allFileNames().filter((name) => name.toLowerCase().includes(this.query().toLowerCase())),
  );
}
