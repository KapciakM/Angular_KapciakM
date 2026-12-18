import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  selector: 'app-not-found-component',
  styleUrl: './not-found-component.css',
  templateUrl: './not-found-component.html',
})
export class NotFoundComponent {
  private readonly router = inject(Router);
  readonly attemptedUrl = this.router.url;
}
