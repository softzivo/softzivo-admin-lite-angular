import { Component, computed, input } from '@angular/core';

@Component({ selector: 'app-bar-list', host: { class: 'contents' }, templateUrl: './bar-list.html' })
export class BarList {
  readonly rows = input.required<{ name: string; value: number }[]>();
  readonly format = input.required<(n: number) => string>();

  protected readonly max = computed(() => Math.max(...this.rows().map((r) => r.value)));
}
