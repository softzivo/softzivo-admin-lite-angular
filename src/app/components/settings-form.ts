import { Component, signal } from '@angular/core';
import { Control, Field } from '@/components/field';
import { Button } from '@/components/button';

const alerts = [
  { id: 'late', label: 'An order is late', on: true },
  { id: 'stock', label: 'A part is running low', on: true },
  { id: 'summary', label: 'Weekly sales summary', on: false },
];

@Component({
  selector: 'app-settings-form',
  imports: [Control, Field, Button],
  host: { class: 'contents' },
  template: `
    <form (input)="saved.set(false)" (submit)="onSubmit($event)" class="flex flex-col gap-10">
      <fieldset class="grid gap-5 sm:grid-cols-2">
        <legend class="mb-4 text-lg font-semibold">Your details</legend>
        <app-field for="name" label="Name">
          <input appControl name="name" autocomplete="name" value="Mina Aldous" required />
        </app-field>
        <app-field for="email" label="Email">
          <input appControl name="email" type="email" autocomplete="email" value="mina@example.com" required />
        </app-field>
      </fieldset>
      <fieldset>
        <legend class="mb-2 text-lg font-semibold">Email me when</legend>
        @for (a of alerts; track a.id) {
          <label class="flex cursor-pointer items-center justify-between gap-4 border-b border-line py-3">
            {{ a.label }}
            <input type="checkbox" role="switch" [attr.name]="a.id" [checked]="a.on" class="peer sr-only" />
            <span
              aria-hidden="true"
              class="h-6 w-11 shrink-0 rounded-full bg-muted p-0.5 transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand after:block after:h-5 after:w-5 after:rounded-full after:bg-surface after:transition-transform peer-checked:after:translate-x-5"
            ></span>
          </label>
        }
      </fieldset>
      <div class="flex items-center gap-4">
        <button appButton type="submit">Save settings</button>
        <p role="status" class="font-semibold text-good">{{ saved() ? 'Settings saved' : '' }}</p>
      </div>
    </form>
  `,
})
export class SettingsForm {
  protected readonly alerts = alerts;
  protected readonly saved = signal(false);

  protected onSubmit(e: SubmitEvent) {
    e.preventDefault();
    // Send the form to your API here.
    this.saved.set(true);
  }
}
