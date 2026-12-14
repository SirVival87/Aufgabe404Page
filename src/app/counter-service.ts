import { Injectable, signal } from '@angular/core';

/** Allowed keys for the per-component counters. */
export type CounterKey = 'A' | 'B' | 'C';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  counter = 0;

  /** One counter per component, kept in the root service so it survives navigation. */
  counts = signal<Record<CounterKey, number>>({ A: 0, B: 0, C: 0 });

  increment() {
    this.counter++;
  }
  decrement() {
    this.counter--;
  }

  /** Increases the counter of the given component by 1. */
  incrementFor(key: CounterKey) {
    this.counts.update((counts) => ({ ...counts, [key]: counts[key] + 1 }));
  }

  /** Decreases the counter of the given component by 1. */
  decrementFor(key: CounterKey) {
    this.counts.update((counts) => ({ ...counts, [key]: counts[key] - 1 }));
  }

  /** Resets all component counters to 0. */
  resetAll() {
    this.counts.set({ A: 0, B: 0, C: 0 });
  }

  /** Resets the counter of the given component to 0. */
  resetComponent(key: CounterKey) {
    this.counts.set({ ...this.counts(), [key]: 0 });
  }

  /**Adds amount: value via input to global counter */
  incrementInput(amount: number) {
    this.counter += amount;
  }
}

export class CounterServiceLokal {
  counter = 0;

  incrementLokal() {
    this.counter++;
  }
  decrementLokal() {
    this.counter--;
  }
}
