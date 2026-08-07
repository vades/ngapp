import { Component, inject } from '@angular/core';
import { SearchStateService } from '@core/services';

@Component({
  selector: 'app-state-management-local-view',
  imports: [],
  templateUrl: './state-management-local-view.html',
  styles: ``,
  providers: [SearchStateService],
})
export class StateManagementLocalView {
  search = inject(SearchStateService);
}
