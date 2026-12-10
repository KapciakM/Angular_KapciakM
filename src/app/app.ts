import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RandomComponent } from './random/random';
import { Random } from './random';
import { List } from './list/list'

@Component({
  imports: [RouterOutlet, RandomComponent, List],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularPodstawy');
  message = 'Hello Angular'
}
