import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient} from '@angular/common/http';
import { routes } from './app.routes';
import { LocationsService } from './locations.service';
import { LocationsServiceHttp } from './locations.service.http';
import { WeatherDataService } from './weather-data.service';
import { WeatherDataServiceHttp } from './weather-data.service.http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: LocationsService, useClass: LocationsServiceHttp },
    { provide: WeatherDataService, useClass: WeatherDataServiceHttp },
  ]
};
