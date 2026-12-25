import { Component, Directive, inject, input } from '@angular/core';
import { controlStyle } from '@/lib/ui';

/** A label over an input, with a hint or an error under it. Put `appControl` on the input. */
@Component({
  selector: 'app-field',
  host: { class: 'flex flex-col gap-1.5' },
  template: `
    <label [for]="for()" class="font-semibold">{{ label() }}</label>
    <ng-content />
    @if (error() || hint()) {
      <p [id]="for() + '-note'" class="text-sm" [class]="error() ? 'text-bad' : 'text-muted'">
        {{ error() ?? hint() }}
      </p>
    }
  `,
})
export class Field {
  /** The id of the input. */
  readonly for = input.required<string>();
  readonly label = input.required<string>();
  readonly hint = input<string>();
  readonly error = input<string>();
}

/** Connects an input or a select to the field around it. */
@Directive({
  selector: 'input[appControl], select[appControl]',
  host: {
    '[id]': 'field.for()',
    '[attr.aria-invalid]': 'field.error() ? true : undefined',
    '[attr.aria-describedby]': "field.error() || field.hint() ? field.for() + '-note' : undefined",
    '[class]': 'style',
  },
})
export class Control {
  protected readonly field = inject(Field);
  protected readonly style = controlStyle;
}
