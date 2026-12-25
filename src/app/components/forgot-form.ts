import { Component, signal } from '@angular/core';
import { Control, Field } from '@/components/field';
import { Button } from '@/components/button';

@Component({
  selector: 'app-forgot-form',
  imports: [Field, Control, Button],
  host: { class: 'contents' },
  template: `
    <form (submit)="onSubmit($event)" class="flex flex-col gap-5">
      <app-field for="email" label="Email">
        <input appControl name="email" type="email" autocomplete="email" required />
      </app-field>
      <button appButton type="submit">Send link</button>
      <p role="status" class="font-semibold text-good">
        {{ sent() ? 'This is where your server sends the email.' : '' }}
      </p>
    </form>
  `,
})
export class ForgotForm {
  protected readonly sent = signal(false);

  protected onSubmit(e: SubmitEvent) {
    e.preventDefault();
    // Send the email from your server here.
    this.sent.set(true);
  }
}
