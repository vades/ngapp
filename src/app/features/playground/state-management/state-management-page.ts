import { Component } from '@angular/core';
import { StateManagementLocalView } from './state-management-local-view/state-management-local-view';
import { StateManagementServiceView } from './state-management-service-view/state-management-service-view';

@Component({
  selector: 'app-state-management-page',
  imports: [StateManagementLocalView, StateManagementServiceView],
  templateUrl: './state-management-page.html',
  styles: ``,
})
export class StateManagementPage {}
