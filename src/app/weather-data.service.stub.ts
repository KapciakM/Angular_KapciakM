import { Injectable } from '@angular/core';
import { LocationWeather, WeatherDataService } from './weather-data.service';
import { Observable, of, throwError } from 'rxjs';

@Injectable()
export class WeatherDataServiceStub extends WeatherDataService {
  private readonly pool: LocationWeather[] = [
    { id: 1, name: 'Szczecin', temperature: 18, humidity: 72, measuredAt: '2026-12-18T12:00:00' },
    { id: 2, name: 'Warszawa', temperature: 21, humidity: 55, measuredAt: '2026-12-18T12:00:00' },
    { id: 3, name: 'Kraków', temperature: 16, humidity: 81, measuredAt: '2026-12-18T12:00:00' },
  ];

  override getLocation(id: number): Observable<LocationWeather> {
    const found = this.pool.find((l) => l.id === id);
    return found ? of(found) : throwError(() => ({ status: 404 }));
  }
}
