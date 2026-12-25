import { Component, computed, input } from '@angular/core';
import { Status } from '@/components/status';
import { PrintButton } from '@/components/print-button';
import { formatMoney, formatDate, orderLines, invoices, customers } from '@/lib/data';

@Component({
  selector: 'app-invoice-page',
  imports: [Status, PrintButton],
  host: { class: 'block mx-auto max-w-3xl' },
  templateUrl: './invoice-page.html',
})
export class InvoicePage {
  readonly id = input.required<string>();

  protected readonly formatMoney = formatMoney;
  protected readonly formatDate = formatDate;
  protected readonly orderLines = orderLines;

  // The router only opens this page for an invoice that exists.
  protected readonly invoice = computed(() => invoices.find((x) => x.id === this.id())!);
  protected readonly order = computed(() => this.invoice().order);
  protected readonly customer = computed(() => customers.find((c) => c.name === this.order().customer)!);
}
