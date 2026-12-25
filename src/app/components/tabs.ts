import { Component, signal, viewChild, ElementRef, input } from '@angular/core';

let count = 0;

@Component({ selector: 'app-tabs', host: { class: 'contents' }, templateUrl: './tabs.html' })
export class Tabs {
  readonly label = input.required<string>();
  readonly tabs = input.required<{ title: string; content: string }[]>();

  protected readonly at = signal(0);
  protected readonly id = `tabs-${count++}`;
  private readonly list = viewChild.required<ElementRef<HTMLDivElement>>('list');

  protected move(step: number) {
    this.at.update((at) => (at + step + this.tabs().length) % this.tabs().length);
    (this.list().nativeElement.children[this.at()] as HTMLElement).focus();
  }
}
