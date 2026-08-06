import { Service } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Service()
export class FileObservableService {
  // Simulates reading a local file with a delay
  readFile(fileName: string): Observable<string> {
    const processingTime = 2000;
    console.log(`Started reading: ${fileName}`);
    return of(`Content of ${fileName} (Processed at ${new Date().toLocaleTimeString()})`).pipe(
      delay(processingTime),
    );
  }
}
