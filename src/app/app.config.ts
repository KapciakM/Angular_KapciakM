import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { LocationsService } from './locations.service';
import { LocationsServiceStub } from './locations.service.stub';
import { WeatherDataService } from './weather-data.service';
import { WeatherDataServiceStub } from './weather-data.service.stub';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LocationsService, useClass: LocationsServiceStub },
    { provide: WeatherDataService, useClass: WeatherDataServiceStub },
  ]
};
