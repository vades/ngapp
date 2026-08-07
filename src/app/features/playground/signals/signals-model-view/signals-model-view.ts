import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signals-model-view',
  imports: [FormsModule],
  templateUrl: './signals-model-view.html',
  styles: ``,
})
export class SignalsModelView {
  // model() creates a writable signal AND automatically wires up
  // a corresponding output event (searchTermChange), enabling
  // [(searchTerm)] two-way binding syntax in the parent template.
  searchTerm = model<string>('');

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  clear() {
    this.searchTerm.set('');
  }
}
