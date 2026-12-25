import { Component, computed, input } from '@angular/core';
import { LucideArrowDown, LucideArrowUp, LucideDynamicIcon } from '@lucide/angular';

@Component({
  selector: 'app-change',
  imports: [LucideDynamicIcon],
  host: {
    class: 'inline-flex items-center gap-0.5 text-sm font-semibold',
    '[class]': 'good() ? "text-good" : "text-bad"',
  },
  template: `
    <svg [lucideIcon]="arrow()" aria-hidden="true" class="h-3.5 w-3.5" />
    <span class="sr-only">{{ change() >= 0 ? 'up' : 'down' }}</span>
    {{ size() }}%
  `,
})
export class Change {
  readonly now = input.required<number>();
  readonly before = input.required<number>();
  readonly lessIsGood = input<boolean>();

  protected readonly change = computed(() => Math.round(((this.now() - this.before()) / this.before()) * 100));
  protected readonly good = computed(() => (this.lessIsGood() ? this.change() <= 0 : this.change() >= 0));
  protected readonly size = computed(() => Math.abs(this.change()));
  protected readonly arrow = computed(() => (this.change() >= 0 ? LucideArrowUp : LucideArrowDown));
}
