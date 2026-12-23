import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { catchError, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocationWeather, WeatherDataService } from '../weather-data.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatList, MatListItem } from '@angular/material/list';

@Component({
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatList,
    MatListItem,
  ],
  selector: 'app-details-component',
  styleUrl: './details-component.css',
  templateUrl: './details-component.html',
})
export class DetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly weatherData = inject(WeatherDataService);
  private readonly destroyRef = inject(DestroyRef);
  readonly location = signal<LocationWeather | undefined>(undefined);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        switchMap((id) =>
          this.weatherData.getLocation(id).pipe(
            map((data) => ({ data, error: null as string | null })),
            catchError((e) =>
              of({
                data: undefined,
                error: e.status === 404
                ? 'Nie znaleziono lokalizacji.'
                  : e.satatus === 400
                    ? 'Niepoprawny identyfikator.'
                    : 'Błąd serwera lub brak połączenia z backendem.'
              }),
            ),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((r)=> {
        this.location.set(r.data);
        this.error.set(r.error);
    });
  }
}
