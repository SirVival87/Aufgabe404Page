import { Component, inject } from '@angular/core';
import { CounterKey, CounterService, CounterServiceLokal } from '../../counter-service';

@Component({
  imports: [],
  selector: 'app-comp-a',
  styleUrl: './comp-a.scss',
  templateUrl: './comp-a.html',
  providers: [CounterServiceLokal],
})
export class CompA {
  protected readonly counterService = inject(CounterService);
  protected readonly counterServiceLokal = inject(CounterServiceLokal);

  /** Key of this component's counter in the root CounterService. */
  readonly key: CounterKey = 'A';
}
