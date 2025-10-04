import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
})
export class Card {
  @Input() title = 'Card Title';
  @Input() description = 'This is a simple card component created with Tailwind CSS in Angular.';
  @Input() link: string | null = null;
  @Input() cta = 'Read More';
  @Input() color: 'blue' | 'green' | 'purple' | 'orange' = 'blue';

  // returns a Tailwind accent class based on the provided color
  get accentClass() {
    switch (this.color) {
      case 'green':
        return 'bg-green-500 hover:bg-green-600';
      case 'purple':
        return 'bg-purple-500 hover:bg-purple-600';
      case 'orange':
        return 'bg-orange-500 hover:bg-orange-600';
      default:
        return 'bg-blue-500 hover:bg-blue-600';
    }
  }
}
