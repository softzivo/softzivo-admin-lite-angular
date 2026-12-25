import { Component } from '@angular/core';
import { Button } from '@/components/button';
import { RouterLink } from '@angular/router';
import { PageTitle } from '@/components/page-title';
import { OrdersTable } from '@/components/orders-table';
import { orders } from '@/lib/data';

@Component({
  selector: 'app-orders-page',
  imports: [Button, RouterLink, PageTitle, OrdersTable],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="Orders">
      <a appButton routerLink="/orders/new">New order</a>
    </app-page-title>
    <app-orders-table [orders]="orders" />
  `,
})
export class OrdersPage {
  protected readonly orders = orders;
}
