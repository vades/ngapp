import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { map } from 'rxjs';

type AppConfig = {
  appName: string;
  version: string;
  status: string;
};

@Component({
  selector: 'app-playground-page',
  imports: [JsonPipe],
  templateUrl: './playground-page.html',
  styles: ``,
})
export class PlaygroundPage {
  private route = inject(ActivatedRoute);
  config = toSignal(this.route.data.pipe(map((data) => data['config'] as AppConfig)), {
    initialValue: this.route.snapshot.data['config'] as AppConfig,
  });

  config2 = this.route.snapshot.data['config'];
}
