import { Component, inject, input, output } from '@angular/core';
import { CounterService } from '../../counter-service';

@Component({
  imports: [],
  selector: 'app-home-included',
  styleUrl: './home-included.scss',
  templateUrl: './home-included.html',
})
export class HomeIncluded {
  protected readonly counterService = inject(CounterService);
  value = input<number>(0);

  halloWeltEvent = output<void>();
}
