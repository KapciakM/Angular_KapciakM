import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Location, LocationsService } from './locations.service';

@Injectable()
export class LocationsServiceStub extends LocationsService {
  override getLocations(): Observable<Location[]> {
    return of([
      { id: 1, name: 'Szczecin' },
      { id: 2, name: 'Warszawa' },
      { id: 3, name: 'Kraków' },
    ]);
  }
}
