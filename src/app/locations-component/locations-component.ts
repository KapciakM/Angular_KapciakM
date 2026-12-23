import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location, LocationsService } from '../locations.service';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatListModule, MatButtonModule, MatIconModule],
  selector: 'app-locations-component',
  styleUrl: './locations-component.css',
  templateUrl: './locations-component.html',
  standalone: true,
})
export class LocationsComponent implements OnInit {
  private readonly locationsService = inject(LocationsService);
  locations = signal<Location[]>([]);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.locationsService.getLocations().subscribe({
      next: (data) => this.locations.set(data),
      error: () => this.error.set('Nie udało się pobrać listy lokalizacji.')
    });
  }
}
