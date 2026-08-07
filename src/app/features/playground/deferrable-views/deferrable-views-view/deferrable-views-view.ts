import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-deferrable-views-view',
  imports: [],
  templateUrl: './deferrable-views-view.html',
  styles: ``,
})
export class DeferrableViewsView implements OnInit {
  dataPoints: any[] = [];

  ngOnInit() {
    // Simulating processing a large local file/array
    this.dataPoints = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1 }));
    console.log('Heavy component initialized.');
  }
}
