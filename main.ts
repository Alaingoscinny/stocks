import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { StocksService } from './app/services/stocks';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    StocksService,
    provideHttpClient()
  ]
}).catch(err => console.error(err));


