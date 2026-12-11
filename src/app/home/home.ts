import { Component, inject } from '@angular/core';
import { CounterService } from '../counter-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly counterService = inject(CounterService);
}
