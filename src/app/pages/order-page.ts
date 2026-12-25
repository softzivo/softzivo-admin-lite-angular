import { Component, computed, input } from '@angular/core';
import { LucideCheck, LucideMail, LucideMapPin } from '@lucide/angular';
import { Button } from '@/components/button';
import { RouterLink } from '@angular/router';
import { PageTitle } from '@/components/page-title';
import { Status } from '@/components/status';
import { Panel } from '@/components/panel';
import { PartArt } from '@/components/part-art';
import { Avatar } from '@/components/avatar';
import { formatDate, orderLines, formatMoney, orders, customers, invoices, type OrderStatus } from '@/lib/data';

const steps = ['Received', 'Packed', 'Shipped'];

const reached: Record<OrderStatus, number> = { New: 1, Late: 1, Packing: 1, Shipped: 3 };

@Component({
  selector: 'app-order-page',
  imports: [Button, LucideCheck, LucideMapPin, LucideMail, RouterLink, PageTitle, Status, Panel, PartArt, Avatar],
  host: { class: 'contents' },
  templateUrl: './order-page.html',
})
export class OrderPage {
  readonly id = input.required<string>();

  protected readonly formatDate = formatDate;
  protected readonly orderLines = orderLines;
  protected readonly formatMoney = formatMoney;
  protected readonly steps = steps;

  // The router only opens this page for an order that exists.
  protected readonly order = computed(() => orders.find((x) => x.id === this.id())!);
  protected readonly customer = computed(() => customers.find((c) => c.name === this.order().customer)!);
  protected readonly invoice = computed(() => invoices.find((i) => i.order.id === this.id()));
  protected readonly done = computed(() => reached[this.order().status]);
}
