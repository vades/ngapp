import { Component, inject } from '@angular/core';
import { FileObservableService } from '@core/services';
import { Subject, switchMap, mergeMap, exhaustMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-rxjs-view',
  imports: [],
  templateUrl: './rxjs-view.html',
  styles: ``,
})
export class RxjsView {
  private fileService = inject(FileObservableService);

  // Subjects to trigger our streams
  private switchTrigger = new Subject<string>();
  private mergeTrigger = new Subject<string>();
  private exhaustTrigger = new Subject<string>();

  logs: string[] = [];
  fileCounter = 0;

  constructor() {
    // 1. switchMap Implementation
    this.switchTrigger
      .pipe(
        tap((name) => this.addLog(`Action: switchMap for ${name}`)),
        switchMap((name) => this.fileService.readFile(name)),
        takeUntilDestroyed(), // Modern way to clean up
      )
      .subscribe((result) => this.addLog(`Result: ${result}`));

    // 2. mergeMap Implementation
    this.mergeTrigger
      .pipe(
        tap((name) => this.addLog(`Action: mergeMap for ${name}`)),
        mergeMap((name) => this.fileService.readFile(name)),
        takeUntilDestroyed(),
      )
      .subscribe((result) => this.addLog(`Result: ${result}`));

    // 3. exhaustMap Implementation
    this.exhaustTrigger
      .pipe(
        tap((name) => this.addLog(`Action: exhaustMap for ${name}`)),
        exhaustMap((name) => this.fileService.readFile(name)),
        takeUntilDestroyed(),
      )
      .subscribe((result) => this.addLog(`Result: ${result}`));
  }

  triggerAction(type: string) {
    this.fileCounter++;
    const fileName = `LocalFile_${this.fileCounter}.txt`;

    if (type === 'switch') this.switchTrigger.next(fileName);
    if (type === 'merge') this.mergeTrigger.next(fileName);
    if (type === 'exhaust') this.exhaustTrigger.next(fileName);
  }

  private addLog(message: string) {
    this.logs.unshift(message); // Add to top of list
  }
}
