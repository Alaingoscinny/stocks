import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector: 'summary',
imports: [CommonModule],
styleUrls: ['./summary.css'],
templateUrl: './summary.html'
})
export class SummaryComponent {

  @Input() stock: any;

  isNegative() {
  return (this.stock && this.stock.change < 0);
  }

  isPositive() {
  return (this.stock && this.stock.change > 0);
  }

}
