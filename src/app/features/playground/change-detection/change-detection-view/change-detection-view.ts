import {
  Component,
  ChangeDetectorRef,
  OnInit,
  ChangeDetectionStrategy,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

// We define an interface for our local file data
export interface LocalFile {
  name: string;
  size: number;
  lastModified: number;
}

@Component({
  selector: 'app-change-detection-view',
  imports: [],
  templateUrl: './change-detection-view.html',
  styles: ``,
})
export class ChangeDetectionView {
  fileData = input.required<LocalFile>();

  getFormattedDate(timestamp: number): string {
    // This function only runs when change detection is triggered
    console.log('Rendering FileCardComponent...');
    return new Date(timestamp).toLocaleTimeString();
  }
}
