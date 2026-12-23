import { Observable } from 'rxjs';

export interface Location {
  id: number;
  name: string;
}

export abstract class LocationsService {
  abstract getLocations(): Observable<Location[]>;
}
