import { Component, input } from '@angular/core';
import { PageTitle } from '@/components/page-title';
import { ProductList } from '@/components/product-list';
import { lowStock, products } from '@/lib/data';

@Component({
  selector: 'app-products-page',
  imports: [PageTitle, ProductList],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="Products" [intro]="intro" />
    <app-product-list [products]="products" [find]="find()" />
  `,
})
export class ProductsPage {
  /** The part from the address, such as /products?find=BR-0310. */
  readonly find = input('', { transform: (value?: string) => value ?? '' });
  protected readonly products = products;
  protected readonly intro = `${products.length} parts, ${lowStock.length} running low`;
}
