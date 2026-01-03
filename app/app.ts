import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router';


@Component({
selector: 'app-root',
imports: [
FormsModule,
RouterLink,
RouterOutlet
],
templateUrl: './app.html',
styleUrls: ['./app.css']
})

export class AppComponent {}
