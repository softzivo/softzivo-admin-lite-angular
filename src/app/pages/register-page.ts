import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthPage } from '@/components/auth-page';
import { RegisterForm } from '@/components/register-form';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, AuthPage, RegisterForm],
  host: { class: 'contents' },
  template: `
    <app-auth-page heading="Create an account" intro="Nothing is sent or saved in this demo.">
      <app-register-form />
      <p class="mt-6">
        <a routerLink="/login" class="font-semibold text-brand underline-offset-4 hover:underline">
          I already have an account
        </a>
      </p>
    </app-auth-page>
  `,
})
export class RegisterPage {}
