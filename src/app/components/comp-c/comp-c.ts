import { Component, inject } from '@angular/core';
import { CounterKey, CounterService, CounterServiceLokal } from '../../counter-service';

@Component({
  imports: [],
  selector: 'app-comp-c',
  styleUrl: './comp-c.scss',
  templateUrl: './comp-c.html',
  providers: [CounterServiceLokal],
})
export class CompC {
  protected readonly counterService = inject(CounterService);
  protected readonly counterServiceLokal = inject(CounterServiceLokal);

  /** Key of this component's counter in the root CounterService. */
  readonly key: CounterKey = 'C';
}
