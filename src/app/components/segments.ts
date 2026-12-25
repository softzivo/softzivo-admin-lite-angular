import { Component, input, model } from '@angular/core';

/** Buttons of which one is chosen, for filters and periods. */
@Component({
  selector: 'app-segments',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    class: 'flex max-w-full overflow-x-auto rounded-lg bg-sunken p-1',
  },
  template: `
    @for (o of options(); track o.value) {
      <button
        type="button"
        [attr.aria-pressed]="value() === o.value"
        (click)="value.set(o.value)"
        class="min-h-8 rounded-md px-3 font-semibold whitespace-nowrap text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink"
      >
        {{ o.label }}
      </button>
    }
  `,
})
export class Segments<T extends string> {
  readonly label = input.required<string>();
  readonly options = input.required<{ value: T; label: string }[]>();
  readonly value = model.required<T>();
}
