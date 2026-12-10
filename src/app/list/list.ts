import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  items: string[] = [];

  addItem(event: Event, input: HTMLInputElement): void {
    event.preventDefault();

    const text = input.value.trim();
    if (text.length === 0) return;

    this.items.push(text);
    input.value = '';
  }

  removeItem(index: number): void{
    this.items.splice(index, 1);
  }
}
