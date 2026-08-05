import { Service } from '@angular/core';

@Service()
export class DataService {
  getFilePath(fileName: string): string {
    return `/data/${fileName}.json`;
  }
}
