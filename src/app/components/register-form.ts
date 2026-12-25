import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Control, Field } from '@/components/field';
import { Button } from '@/components/button';

@Component({
  selector: 'app-register-form',
  imports: [Control, Field, Button],
  host: { class: 'contents' },
  template: `
    <form (submit)="onSubmit($event)" class="flex flex-col gap-5">
      <app-field for="name" label="Name"><input appControl name="name" autocomplete="name" required /></app-field>
      <app-field for="email" label="Email">
        <input appControl name="email" type="email" autocomplete="email" required />
      </app-field>
      <app-field for="password" label="Password" hint="At least 8 characters">
        <input appControl name="password" type="password" [attr.minlength]="8" autocomplete="new-password" required />
      </app-field>
      <button appButton type="submit">Create account</button>
    </form>
  `,
})
export class RegisterForm {
  private readonly router = inject(Router);

  protected onSubmit(e: SubmitEvent) {
    e.preventDefault();
    // Create the account on your server here.
    this.router.navigateByUrl('/');
  }
}
