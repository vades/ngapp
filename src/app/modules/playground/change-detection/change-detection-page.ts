import { Component } from '@angular/core';
import { ChangeDetectionView } from '@modules/playground/change-detection/change-detection-view/change-detection-view';

// We define an interface for our local file data
export interface LocalFile {
  name: string;
  size: number;
  lastModified: number;
}

@Component({
  selector: 'app-change-detection-page',
  imports: [ChangeDetectionView],
  templateUrl: './change-detection-page.html',
  styles: ``,
})
export class ChangeDetectionPage {
  fileData: LocalFile = {
    name: 'My Name',
    size: 25,
    lastModified: 12589,
  };

  public onSizeChange() {
    this.fileData = {
      ...this.fileData,
      size: this.fileData.size + 1,
    };
  }
}
