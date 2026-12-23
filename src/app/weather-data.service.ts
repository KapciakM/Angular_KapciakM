import { Observable } from 'rxjs';
export interface LocationWeather {
  id: number;
  name: string;
  temperature: number;
  humidity: number;
  measuredAt?: string;
}

export abstract class WeatherDataService {
  abstract getLocation(id: number): Observable<LocationWeather>;
}
