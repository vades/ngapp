import { httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DataService } from '@core/services';

export type UserProfile = {
  name: string;
  role: string;
  bio: string;
};

@Component({
  selector: 'app-http-resource-view',
  imports: [],
  templateUrl: './http-resource-view.html',
  styles: ``,
})
export class HttpResourceView {
  private dataService = inject(DataService);

  // A signal that acts as a dependency for our request
  selectedFile = signal<string>('user-profile');

  // httpResource automatically re-runs whenever 'selectedFile' changes
  userResource = httpResource<UserProfile>(() => {
    const path = this.dataService.getFilePath(this.selectedFile());
    return path;
  });

  toggleProfile() {
    // Changing this signal triggers a new HTTP request automatically
    const nextFile = this.selectedFile() === 'user-profile' ? 'admin-profile' : 'user-profile';
    this.selectedFile.set(nextFile);
  }
}
