import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map, startWith } from 'rxjs';

@Component({
  selector: 'app-observable-to-signal-view',
  imports: [ReactiveFormsModule],
  templateUrl: './observable-to-signal-view.html',
  styles: ``,
})
export class ObservableToSignalView {
  fileNameControl = new FormControl('', { nonNullable: true });

  // The FormControl's valueChanges is an RxJS Observable.
  // toSignal() converts it into a signal we can read in the template
  // without manually subscribing/unsubscribing (no memory leaks!).
  validationMessage = toSignal(
    this.fileNameControl.valueChanges.pipe(
      startWith(this.fileNameControl.value),
      map((name) => {
        if (!name) return 'Please enter a file name.';
        const validExtensions = ['.txt', '.png', '.docx', '.jpg'];
        const isValid = validExtensions.some((ext) => name.endsWith(ext));
        return isValid ? `"${name}" looks valid.` : 'Unsupported file extension.';
      }),
    ),
    { initialValue: 'Please enter a file name.' },
  );
}
