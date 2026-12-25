import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';

/** A button with a small panel under it. Closes on Escape, on a click outside and after a choice. */
@Component({
  selector: 'app-popover',
  host: {
    class: 'block sm:relative',
    '(document:pointerdown)': 'closeOutside($event)',
    '(document:keydown.escape)': 'closeWithKey()',
  },
  template: `
    <button
      #trigger
      type="button"
      [attr.aria-label]="label()"
      [attr.aria-expanded]="open()"
      (click)="open.set(!open())"
      [class]="buttonClass()"
    >
      <ng-content select="[button]" />
    </button>
    @if (open()) {
      <div
        (click)="closeAfterChoice($event)"
        class="absolute inset-x-4 top-full z-10 mt-2 rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/20 sm:inset-x-auto sm:right-0 sm:w-80"
      >
        <ng-content />
      </div>
    }
  `,
})
export class Popover {
  readonly label = input.required<string>();
  readonly buttonClass = input('');

  protected readonly open = signal(false);
  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  protected closeOutside(e: Event) {
    if (!this.root.nativeElement.contains(e.target as Node)) this.open.set(false);
  }

  protected closeWithKey() {
    if (!this.open()) return;
    this.open.set(false);
    this.trigger().nativeElement.focus();
  }

  protected closeAfterChoice(e: Event) {
    if ((e.target as HTMLElement).closest('a, button')) this.open.set(false);
  }
}
