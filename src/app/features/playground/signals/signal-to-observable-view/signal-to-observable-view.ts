import { Component, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-signal-to-observable-view',
  imports: [],
  templateUrl: './signal-to-observable-view.html',
  styles: ``,
})
export class SignalToObservableView {
  // The raw, immediately-updating signal from user keystrokes.
  rawQuery = signal('');

  // Convert the signal into an Observable so we can use debounceTime —
  // a common RxJS operator with no direct signal equivalent.
  private rawQuery$ = toObservable(this.rawQuery);

  // Convert the debounced Observable back into a signal for the template.
  debouncedQuery = toSignal(this.rawQuery$.pipe(debounceTime(300), distinctUntilChanged()), {
    initialValue: '',
  });
}
