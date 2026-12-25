import { Component, linkedSignal, signal, computed, input } from '@angular/core';
import { LucideDynamicIcon, LucideLayoutGrid, LucideList } from '@lucide/angular';
import { Segments } from '@/components/segments';
import { Button } from '@/components/button';
import { PartArt } from '@/components/part-art';
import { Status } from '@/components/status';
import { Meter } from '@/components/meter';
import { formatMoney, stockLevel, type Product } from '@/lib/data';

const views = [
  { value: 'cards', icon: LucideLayoutGrid },
  { value: 'rows', icon: LucideList },
] as const;

@Component({
  selector: 'app-product-list',
  imports: [LucideDynamicIcon, Segments, Button, PartArt, Status, Meter],
  host: { class: 'contents' },
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly views = views;
  readonly products = input.required<Product[]>();
  readonly find = input.required<string>();
  protected readonly formatMoney = formatMoney;
  protected readonly stockLevel = stockLevel;
  protected readonly query = linkedSignal(() => this.find());
  protected readonly category = signal('All');
  protected readonly view = signal<'cards' | 'rows'>('cards');
  protected readonly categories = computed(() =>
    ['All', ...new Set(this.products().map((p) => p.category))].map((c) => ({ value: c, label: c })),
  );
  protected readonly needle = computed(() => this.query().trim().toLowerCase());
  protected readonly rows = computed(() =>
    this.products()
      .filter((p) => this.category() === 'All' || p.category === this.category())
      .filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(this.needle())),
  );
}
