import { Component, inject, viewChild, ElementRef, signal, computed } from '@angular/core';
import {
  LucideDynamicIcon,
  LucideFileText,
  LucidePackage,
  LucideSearch,
  LucideShoppingCart,
  LucideUsers,
} from '@lucide/angular';
import { Router } from '@angular/router';
import { orders, products, customers } from '@/lib/data';

const pages = ['Products', 'Customers', 'Invoices', 'Deliveries', 'Reports', 'Components', 'Settings'];

const everything = [
  ...orders.map((o) => ({
    icon: LucideShoppingCart,
    text: `${o.id} ${o.customer}`,
    kind: 'Order',
    href: `/orders/${o.id}`,
  })),
  ...products.map((p) => ({
    icon: LucidePackage,
    text: `${p.name} ${p.sku}`,
    kind: 'Part',
    href: `/products?find=${p.sku}`,
  })),
  ...customers.map((c) => ({ icon: LucideUsers, text: `${c.name}, ${c.city}`, kind: 'Customer', href: '/customers' })),
  ...pages.map((p) => ({ icon: LucideFileText, text: p, kind: 'Page', href: `/${p.toLowerCase()}` })),
];

/** Finds orders, parts, customers and pages. Opens with Ctrl K or Command K. */
@Component({
  selector: 'app-search',
  imports: [LucideSearch, LucideDynamicIcon],
  host: { class: 'contents', '(document:keydown)': 'onShortcut($event)' },
  templateUrl: './search.html',
})
export class Search {
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly query = signal('');
  protected readonly chosen = signal(0);
  protected readonly needle = computed(() => this.query().trim().toLowerCase());
  protected readonly found = computed(() =>
    everything.filter((e) => e.text.toLowerCase().includes(this.needle())).slice(0, 7),
  );

  protected show() {
    this.query.set('');
    this.chosen.set(0);
    this.dialog().nativeElement.showModal();
  }

  protected onShortcut(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!this.dialog().nativeElement.open) this.show();
    }
  }

  protected go(href: string) {
    this.dialog().nativeElement.close();
    this.router.navigateByUrl(href);
  }

  protected onKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      if (this.found().length) this.chosen.set((this.chosen() + step + this.found().length) % this.found().length);
    }
    if (e.key === 'Enter' && this.found()[this.chosen()]) this.go(this.found()[this.chosen()].href);
  }

  /** A click beside the search closes it. */
  protected clicked(event: Event) {
    const dialog = this.dialog().nativeElement;
    if (event.target === dialog) dialog.close();
  }
}
