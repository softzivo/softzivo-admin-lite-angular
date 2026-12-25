import { Component, input } from '@angular/core';

@Component({
  selector: 'app-panel',
  host: { class: 'block min-w-0 rounded-2xl bg-surface p-5' },
  template: `
    @if (heading()) {
      <div class="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 class="text-lg leading-snug font-semibold">{{ heading() }}</h2>
          @if (note()) {
            <p class="text-muted">{{ note() }}</p>
          }
        </div>
        <ng-content select="[action]" />
      </div>
    }
    <ng-content />
  `,
})
export class Panel {
  readonly heading = input<string>();
  readonly note = input<string>();
}
