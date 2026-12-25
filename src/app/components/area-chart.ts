import { Component, signal, computed, input } from '@angular/core';

function niceTop(max: number) {
  const step = [1, 2, 5].flatMap((n) => [1, 10, 100, 1000, 10000, 100000].map((m) => n * m)).sort((a, b) => a - b);
  const size = step.find((s) => max / s <= 4) ?? max;
  return { top: Math.ceil(max / size) * size, size };
}

function curve(points: [number, number][]) {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = points[i - 1];
      const bend = (x - px) / 2.4;
      return `C${px + bend},${py} ${x - bend},${y} ${x},${y}`;
    })
    .join('');
}

/** Two periods on one scale. Point at it to read a value; the table below it holds them all. */
@Component({ selector: 'app-area-chart', host: { class: 'block' }, templateUrl: './area-chart.html' })
export class AreaChart {
  readonly caption = input.required<string>();
  readonly ticks = input.required<string[]>();
  readonly now = input.required<number[]>();
  readonly before = input.required<number[]>();
  readonly format = input.required<(n: number) => string>();

  protected readonly at = signal<number | null>(null);
  protected readonly top = computed(() => niceTop(Math.max(...this.now(), ...this.before())).top);
  protected readonly size = computed(() => niceTop(Math.max(...this.now(), ...this.before())).size);
  protected readonly lines = computed(() =>
    Array.from({ length: Math.round(this.top() / this.size()) + 1 }, (_, i) => i * this.size()),
  );

  protected readonly last = computed(() => this.now().length - 1);

  protected x(i: number) {
    return (i / this.last()) * 100;
  }

  protected y(v: number) {
    return 100 - (v / this.top()) * 100;
  }

  protected path(list: number[]) {
    return curve(list.map((v, i) => [this.x(i), this.y(v)]));
  }

  protected readonly every = computed(() => Math.ceil(this.ticks().length / 7));

  /** What the pointer is over. */
  protected readonly hover = computed(() => {
    const i = this.at();
    if (i === null) return null;
    return {
      x: this.x(i),
      y: this.y(this.now()[i]),
      tick: this.ticks()[i],
      now: this.now()[i],
      before: this.before()[i],
    };
  });

  protected point(e: PointerEvent) {
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left) / box.width) * this.last());
    this.at.set(Math.max(0, Math.min(this.last(), i)));
  }
}
