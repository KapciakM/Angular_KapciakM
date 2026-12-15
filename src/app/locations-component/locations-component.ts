import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location, LocationsService } from '../locations.service';

@Component({
  imports: [RouterLink],
  selector: 'app-locations-component',
  styleUrl: './locations-component.css',
  templateUrl: './locations-component.html',
  standalone: true,
})
export class LocationsComponent implements OnInit {
  private readonly locationsService = inject(LocationsService);
  locations: Location[] = [];

  ngOnInit(): void {
    this.locations = this.locationsService.getLocations();
  }
}
