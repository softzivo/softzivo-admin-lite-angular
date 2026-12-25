import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageTitle } from '@/components/page-title';
import { Status } from '@/components/status';
import { formatMoney, invoices, formatDate, type Invoice, sum } from '@/lib/data';

const total = (status: Invoice['status']) => sum(invoices.filter((i) => i.status === status).map((i) => i.order.total));

@Component({
  selector: 'app-invoices-page',
  imports: [RouterLink, PageTitle, Status],
  host: { class: 'contents' },
  templateUrl: './invoices-page.html',
})
export class InvoicesPage {
  protected readonly statuses = ['Paid', 'Open', 'Overdue'] as const;
  protected readonly formatMoney = formatMoney;
  protected readonly total = total;
  protected readonly invoices = invoices;
  protected readonly formatDate = formatDate;
}
