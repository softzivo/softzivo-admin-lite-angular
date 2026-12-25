import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-meter',
  host: { 'aria-hidden': 'true', class: 'block h-1.5 overflow-hidden rounded-full bg-sunken' },
  template: `
    <div class="h-full rounded-full" [class]="color()" [style.width.%]="width()"></div>
  `,
})
export class Meter {
  readonly value = input.required<number>();
  readonly max = input.required<number>();
  readonly tone = input<'brand' | 'warn' | 'bad'>('brand');

  protected readonly color = computed(
    () => ({ brand: 'bg-chart-1', warn: 'bg-chart-2', bad: 'bg-chart-3' })[this.tone()],
  );

  protected readonly width = computed(() => Math.min(100, (this.value() / this.max()) * 100));
}
