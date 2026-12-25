import { Component } from '@angular/core';
import { PageTitle } from '@/components/page-title';
import { NewOrderForm } from '@/components/new-order-form';

@Component({
  selector: 'app-new-order-page',
  imports: [PageTitle, NewOrderForm],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="New order" />
    <app-new-order-form />
  `,
})
export class NewOrderPage {}
