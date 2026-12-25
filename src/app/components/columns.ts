import { Component, computed, input } from '@angular/core';

@Component({ selector: 'app-columns', host: { class: 'contents' }, templateUrl: './columns.html' })
export class Columns {
  readonly ticks = input.required<string[]>();
  readonly values = input.required<number[]>();

  protected readonly max = computed(() => Math.max(...this.values()));
}
