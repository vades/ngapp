import { Component } from '@angular/core';
import { StateManagementLocalView } from '@modules/playground/state-management/state-management-local-view/state-management-local-view';
import { StateManagementServiceView } from '@modules/playground/state-management/state-management-service-view/state-management-service-view';

@Component({
  selector: 'app-state-management-page',
  imports: [StateManagementLocalView, StateManagementServiceView],
  templateUrl: './state-management-page.html',
  styles: ``,
})
export class StateManagementPage {}
