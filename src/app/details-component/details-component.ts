import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocationWeather, WeatherDataService } from '../weather-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-details-component',
  styleUrl: './details-component.css',
  templateUrl: './details-component.html',
})
export class DetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly weatherData = inject(WeatherDataService);
  private readonly destroyRef = inject(DestroyRef);
  readonly location = signal<LocationWeather | undefined>(undefined);

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));
      this.location.set(this.weatherData.getLocation(id));
    });
  }
}
