import { afterRenderEffect, Component, ElementRef, input, model, viewChild } from '@angular/core';

let count = 0;

@Component({
  selector: 'app-dialog',
  host: { class: 'contents' },
  template: `
    <dialog
      #dialog
      [attr.aria-labelledby]="id"
      (close)="open.set(false)"
      (click)="clicked($event)"
      class="m-auto w-[min(28rem,92vw)] rounded-2xl bg-surface text-ink backdrop:bg-black/50"
    >
      <div class="p-6">
        <h2 [id]="id" class="text-xl font-bold">{{ heading() }}</h2>
        <div class="mt-2 text-muted"><ng-content /></div>
        <div class="mt-6 flex flex-wrap justify-end gap-3"><ng-content select="[actions]" /></div>
      </div>
    </dialog>
  `,
})
export class Dialog {
  readonly heading = input.required<string>();
  readonly open = model.required<boolean>();

  protected readonly id = `dialog-${count++}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open()) dialog.showModal();
      else dialog.close();
    });
  }

  /** A click beside the dialog's content closes it. */
  protected clicked(event: Event) {
    if (event.target === this.dialog().nativeElement) this.open.set(false);
  }
}
