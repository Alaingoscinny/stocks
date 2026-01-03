import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './components/dashboard/dashboard';

@Component({
selector: 'app-root',
imports: [
FormsModule,
DashboardComponent
],
templateUrl: './app.html',
styleUrls: ['./app.css']
})

export class AppComponent {}
