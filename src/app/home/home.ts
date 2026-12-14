import { Component, inject, signal } from '@angular/core';
import { CounterService } from '../counter-service';
import { HomeIncluded } from './home-included/home-included';

@Component({
  imports: [HomeIncluded],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly counterService = inject(CounterService);

  /** True when the headline should be shown in red. */
  protected readonly isRed = signal(false);

  /** Toggles the red headline on and off. */
  toggleRed() {
    this.isRed.update((red) => !red);
  }
}
