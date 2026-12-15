import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found-component',
  styleUrl: './not-found-component.css',
  templateUrl: './not-found-component.html',
})
export class NotFoundComponent {
  private readonly router = inject(Router);
  readonly attemptedUrl = this.router.url;
}
