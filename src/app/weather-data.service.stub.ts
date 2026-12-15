import { Injectable } from '@angular/core';
import { LocationWeather, WeatherDataService } from './weather-data.service';

@Injectable()
export class WeatherDataServiceStub extends WeatherDataService {
  private readonly pool: LocationWeather[] = [
    { id: 1, name: 'Szczecin', temperature: 18, condition: 'Pochmurno', humidity: 72 },
    { id: 2, name: 'Warszawa', temperature: 21, condition: 'Słonecznie', humidity: 55 },
    { id: 3, name: 'Kraków', temperature: 16, condition: 'Lekki deszcz', humidity: 81 },
  ];

  override getLocation(id: number): LocationWeather | undefined {
    return this.pool.find((location) => location.id === id);
  }
}
