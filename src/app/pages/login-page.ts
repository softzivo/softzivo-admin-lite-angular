import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthPage } from '@/components/auth-page';
import { LoginForm } from '@/components/login-form';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, AuthPage, LoginForm],
  host: { class: 'contents' },
  template: `
    <app-auth-page heading="Sign in to Freewheel" intro="Any email and password work in this demo.">
      <app-login-form />
      <p class="mt-6 flex flex-wrap justify-between gap-3">
        <a routerLink="/register" class="font-semibold text-brand underline-offset-4 hover:underline">
          Create an account
        </a>
        <a routerLink="/forgot-password" class="font-semibold text-brand underline-offset-4 hover:underline">
          Forgot password?
        </a>
      </p>
    </app-auth-page>
  `,
})
export class LoginPage {}
