import { Component } from '@angular/core';
import { Button } from '@/components/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [Button, RouterLink],
  host: { class: 'contents' },
  template: `
    <main class="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <p class="text-8xl font-bold tracking-tight text-brand">404</p>
        <h1 class="mt-2 text-2xl font-bold">This page isn’t on any shelf</h1>
        <p class="mt-2 mb-7 text-muted">The address may be wrong, or the page was moved.</p>
        <a appButton routerLink="/">Back to the overview</a>
      </div>
    </main>
  `,
})
export class NotFound {}
