import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-sparkline',
  host: { class: 'contents' },
  template: `
    <svg viewBox="0 0 88 36" aria-hidden="true" class="h-9 w-22 shrink-0" fill="none">
      <polyline
        [attr.points]="points()"
        [attr.stroke]="color()"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
})
export class Sparkline {
  readonly values = input.required<number[]>();
  readonly color = input<string>('var(--chart-1)');

  protected readonly max = computed(() => Math.max(...this.values()));
  protected readonly min = computed(() => Math.min(...this.values()));
  protected readonly points = computed(() =>
    this.values()
      .map(
        (v, i) =>
          `${(2 + (i / (this.values().length - 1)) * 84).toFixed(1)},${(32 - ((v - this.min()) / (this.max() - this.min() || 1)) * 28).toFixed(1)}`,
      )
      .join(' '),
  );
}
