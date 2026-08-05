import { Component } from '@angular/core';
import { HttpResourceView } from '@modules/playground/http-resource/http-resource-view/http-resource-view';

@Component({
  selector: 'app-http-resource-page',
  imports: [HttpResourceView],
  templateUrl: './http-resource-page.html',
  styles: ``,
})
export class HttpResourcePage {}
