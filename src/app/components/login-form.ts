import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Control, Field } from '@/components/field';
import { Button } from '@/components/button';

@Component({
  selector: 'app-login-form',
  imports: [Control, Field, Button],
  host: { class: 'contents' },
  template: `
    <form (submit)="onSubmit($event)" class="flex flex-col gap-5">
      <app-field for="email" label="Email">
        <input appControl name="email" type="email" autocomplete="email" required />
      </app-field>
      <app-field for="password" label="Password">
        <input appControl name="password" type="password" autocomplete="current-password" required />
      </app-field>
      <button appButton type="submit">Sign in</button>
    </form>
  `,
})
export class LoginForm {
  private readonly router = inject(Router);

  protected onSubmit(e: SubmitEvent) {
    e.preventDefault();
    // This only opens the panel. Check the password on your server, and
    // protect the panel's pages there too, before you put it online.
    this.router.navigateByUrl('/');
  }
}
