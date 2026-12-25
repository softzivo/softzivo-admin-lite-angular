import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthPage } from '@/components/auth-page';
import { ForgotForm } from '@/components/forgot-form';

@Component({
  selector: 'app-forgot-password-page',
  imports: [RouterLink, AuthPage, ForgotForm],
  host: { class: 'contents' },
  template: `
    <app-auth-page heading="Forgot your password?" intro="Enter your email and we send you a link to choose a new one.">
      <app-forgot-form />
      <p class="mt-6">
        <a routerLink="/login" class="font-semibold text-brand underline-offset-4 hover:underline">Back to sign in</a>
      </p>
    </app-auth-page>
  `,
})
export class ForgotPasswordPage {}
