import { Component, OnInit } from '@angular/core';
import { StocksService, StockInterface } from '../../services/stocks';
import { CommonModule } from '@angular/common';
import { SummaryComponent } from '../summary/summary';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, SummaryComponent ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class DashboardComponent implements OnInit {
stocks: Array<StockInterface> = [];
symbols: Array<string> = [];

constructor(private service: StocksService) {}

  ngOnInit(): void {
    this.symbols = this.service.get();

    this.service.load(this.symbols)!
      .subscribe(stocks => {
        this.stocks = stocks;
      });
  }
}
