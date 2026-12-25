import { Component, effect, model } from '@angular/core';
import { LucideCircleCheck } from '@lucide/angular';

/** A short notice at the bottom of the screen. It leaves by itself. */
@Component({
  selector: 'app-toast',
  imports: [LucideCircleCheck],
  host: { role: 'status', class: 'pointer-events-none fixed inset-x-4 bottom-6 z-30 flex justify-center' },
  template: `
    @if (message()) {
      <p
        class="flex items-center gap-2.5 rounded-xl bg-ink px-5 py-3 font-semibold text-canvas shadow-2xl shadow-black/30"
      >
        <svg lucideCircleCheck aria-hidden="true" class="h-5 w-5" />
        {{ message() }}
      </p>
    }
  `,
})
export class Toast {
  readonly message = model.required<string>();

  constructor() {
    effect((onCleanup) => {
      if (!this.message()) return;
      const timer = setTimeout(() => this.message.set(''), 3500);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
