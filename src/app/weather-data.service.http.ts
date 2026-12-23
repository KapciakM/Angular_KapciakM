import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { LocationWeather, WeatherDataService } from './weather-data.service';

@Injectable()
export class WeatherDataServiceHttp extends WeatherDataService {
  private readonly http = inject(HttpClient);

  override getLocation(id: number): Observable<LocationWeather> {
    return this.http.get<LocationWeather>(`http://localhost:8080/api/locations/${id}/weather`);
  }
}
