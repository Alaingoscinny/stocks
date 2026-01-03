import { Component, Input } from '@angular/core';
import { StocksService } from '../../services/stocks';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage',
  imports: [CommonModule, FormsModule],
  templateUrl: './manage.html',
  styleUrl: './manage.css',
})
export class Manage {
  symbols: Array<string>;

  @Input() stock: string = '';

  constructor(private service: StocksService) {
  this.symbols = service.get();
  }
  add() {
  this.symbols = this.service.add(this.stock.toUpperCase());
  this.stock = '';
  }
  remove(symbol) {
  this.symbols = this.service.remove(symbol);
  }

}
