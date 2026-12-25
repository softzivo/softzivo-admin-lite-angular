import { Component, signal, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@/components/button';
import { Avatar } from '@/components/avatar';
import { Status } from '@/components/status';
import { formatDate, formatMoney, type OrderStatus, type Order } from '@/lib/data';

type SortKey = 'id' | 'customer' | 'placed' | 'total';

const columns: { key: SortKey; label: string; right?: boolean }[] = [
  { key: 'id', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'placed', label: 'Placed' },
  { key: 'total', label: 'Total', right: true },
];

const filters: ('All' | OrderStatus)[] = ['All', 'New', 'Packing', 'Shipped', 'Late'];

const PAGE_SIZE = 10;

@Component({
  selector: 'app-orders-table',
  imports: [RouterLink, Button, Avatar, Status],
  host: { class: 'block rounded-2xl bg-surface' },
  templateUrl: './orders-table.html',
})
export class OrdersTable {
  readonly orders = input.required<Order[]>();
  protected readonly filters = filters;
  protected readonly columns = columns;
  protected readonly formatDate = formatDate;
  protected readonly formatMoney = formatMoney;
  protected readonly query = signal('');
  protected readonly status = signal<(typeof filters)[number]>('All');
  protected readonly sort = signal<{ key: SortKey; down: boolean }>({ key: 'id', down: true });
  protected readonly page = signal(1);
  protected readonly needle = computed(() => this.query().trim().toLowerCase());
  protected readonly matches = computed(() =>
    this.orders()
      .filter((o) => this.status() === 'All' || o.status === this.status())
      .filter((o) => `${o.id} ${o.customer} ${o.city}`.toLowerCase().includes(this.needle()))
      .sort((a, b) => {
        const x = a[this.sort().key];
        const y = b[this.sort().key];
        const order = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
        return this.sort().down ? -order : order;
      }),
  );

  protected readonly pages = computed(() => Math.max(1, Math.ceil(this.matches().length / PAGE_SIZE)));
  protected readonly start = computed(() => (this.page() - 1) * PAGE_SIZE);
  protected readonly rows = computed(() => this.matches().slice(this.start(), this.start() + PAGE_SIZE));

  protected sortBy(key: SortKey) {
    this.sort.update((s) => ({ key, down: s.key === key ? !s.down : false }));
    this.page.set(1);
  }

  protected clear() {
    this.query.set('');
    this.status.set('All');
    this.page.set(1);
  }
}
