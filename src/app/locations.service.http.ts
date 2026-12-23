import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Location, LocationsService } from './locations.service';

@Injectable()
export class LocationsServiceHttp extends LocationsService {
  private readonly http = inject(HttpClient);

  override getLocations(): Observable<Location[]> {
    return this.http.get<Location[]>('http://localhost:8080/api/locations');
  }
}
