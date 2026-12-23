import { Observable } from 'rxjs';
export interface LocationWeather {
  id: number;
  name: string;
  temperature: number;
  condition: string;
  humidity: number;
}

export abstract class WeatherDataService {
  abstract getLocation(id: number): Observable<LocationWeather>;
}
