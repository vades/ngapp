import { Component, inject } from '@angular/core';
import { FileStoreService } from '@core/services';

@Component({
  selector: 'app-state-management-service-view',
  imports: [],
  templateUrl: './state-management-service-view.html',
  styles: ``,
})
export class StateManagementServiceView {
  store = inject(FileStoreService);
}
