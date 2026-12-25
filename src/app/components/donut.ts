import { Component, computed, input } from '@angular/core';

const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];

/** Shares of a whole. The list beside the ring names every part. */
@Component({ selector: 'app-donut', host: { class: 'grid gap-5' }, templateUrl: './donut.html' })
export class Donut {
  readonly parts = input.required<{ name: string; value: number }[]>();
  readonly total = input.required<string>();
  readonly format = input.required<(n: number) => string>();
  protected readonly colors = colors;
  protected readonly whole = computed(() => this.parts().reduce((s, p) => s + p.value, 0));
  protected readonly round = 2 * Math.PI * 56;
  protected readonly starts = computed(() =>
    this.parts().map(
      (_, i) =>
        this.parts()
          .slice(0, i)
          .reduce((s, p) => s + p.value, 0) / this.whole(),
    ),
  );
}
