import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { StocksService } from './app/services/stocks';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    StocksService,
    provideHttpClient(),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));


