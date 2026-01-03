import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './components/dashboard/dashboard';
import { Manage } from './components/manage/manage';

@Component({
selector: 'app-root',
imports: [
FormsModule,
DashboardComponent,
Manage
],
templateUrl: './app.html',
styleUrls: ['./app.css']
})

export class AppComponent {}
