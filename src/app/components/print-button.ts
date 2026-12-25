import { Component } from '@angular/core';
import { LucidePrinter } from '@lucide/angular';
import { Button } from '@/components/button';

@Component({
  selector: 'app-print-button',
  imports: [LucidePrinter, Button],
  host: { class: 'contents' },
  template: `
    <button appButton variant="quiet" (click)="print()">
      <svg lucidePrinter aria-hidden="true" class="h-5 w-5" />
      Print or save as PDF
    </button>
  `,
})
export class PrintButton {
  protected print() {
    window.print();
  }
}
