import { Injectable } from '@angular/core';
import { Location, LocationsService } from './locations.service';

@Injectable()
export class LocationsServiceStub extends LocationsService {
  override getLocations(): Location[] {
    return [
      { id: 1, name: 'Szczecin' },
      { id: 2, name: 'Warszawa' },
      { id: 3, name: 'Kraków' },
    ];
  }
}
