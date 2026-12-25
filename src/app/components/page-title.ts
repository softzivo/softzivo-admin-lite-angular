import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-title',
  host: { class: 'mb-6 flex flex-wrap items-end justify-between gap-4' },
  template: `
    <div>
      <h1 class="text-3xl font-bold tracking-tight">{{ heading() }}</h1>
      @if (intro()) {
        <p class="mt-1 text-muted">{{ intro() }}</p>
      }
    </div>
    <ng-content />
  `,
})
export class PageTitle {
  readonly heading = input.required<string>();
  readonly intro = input<string>();
}
