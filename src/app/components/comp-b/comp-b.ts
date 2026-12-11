import { Component, inject } from '@angular/core';
import { CounterKey, CounterService, CounterServiceLokal } from '../../counter-service';

@Component({
  imports: [],
  selector: 'app-comp-b',
  styleUrl: './comp-b.scss',
  templateUrl: './comp-b.html',
  providers: [CounterServiceLokal],
})
export class CompB {
  counterService = inject(CounterService);
  counterServiceLokal = inject(CounterServiceLokal);

  /** Key of this component's counter in the root CounterService. */
  readonly key: CounterKey = 'B';
}
