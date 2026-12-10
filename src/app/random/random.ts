import { Component, Input, inject} from '@angular/core';
import { Random } from '../random'

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class RandomComponent {
  @Input() max = 20;

  private readonly randomService = inject(Random);

  number: number | null = null;

  generate(): void {
    this.number = this.randomService.getRandomNumber(this.max);
  }

  get isLow(): boolean {
    return this.number !== null && this.number <= this.max / 2;
  }
}
