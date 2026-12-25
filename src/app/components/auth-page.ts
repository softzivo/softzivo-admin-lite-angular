import { Component, input } from '@angular/core';

const spokes = Array.from({ length: 28 }, (_, i) => {
  const rim = (i / 28) * Math.PI * 2;
  const hub = rim + (i % 2 ? 1.1 : -1.1);
  const x = (angle: number, r: number) => (200 + Math.cos(angle) * r).toFixed(2);
  const y = (angle: number, r: number) => (200 + Math.sin(angle) * r).toFixed(2);
  return { x1: x(hub, 22), y1: y(hub, 22), x2: x(rim, 178), y2: y(rim, 178) };
});

/** The frame of the sign-in, register and password pages. */
@Component({
  selector: 'app-auth-page',
  host: { class: 'contents' },
  template: `
    <main class="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <div class="flex flex-col justify-center px-6 py-14 sm:px-16">
        <div class="w-full max-w-sm">
          <h1 class="text-3xl font-bold tracking-tight">{{ heading() }}</h1>
          <p class="mt-2 mb-8 text-muted">{{ intro() }}</p>
          <ng-content />
        </div>
      </div>
      <div class="relative hidden overflow-hidden bg-side text-side-text lg:block" aria-hidden="true">
        <svg
          viewBox="0 0 400 400"
          class="absolute top-1/2 left-24 h-[130vh] -translate-y-1/2"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="200" cy="200" r="192" stroke-width="9" />
          <circle cx="200" cy="200" r="178" stroke-width="1.5" />
          <circle cx="200" cy="200" r="22" stroke-width="6" />
          @for (s of spokes; track $index) {
            <svg:line [attr.x1]="s.x1" [attr.y1]="s.y1" [attr.x2]="s.x2" [attr.y2]="s.y2" stroke-width="1.2" />
          }
        </svg>
      </div>
    </main>
  `,
})
export class AuthPage {
  protected readonly spokes = spokes;
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
}
