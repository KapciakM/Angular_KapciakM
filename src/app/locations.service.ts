export interface Location {
  id: number;
  name: string;
}

export abstract class LocationsService {
  abstract getLocations(): Location[];
}
