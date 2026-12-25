import { Component, signal, computed } from '@angular/core';
import { LucideDynamicIcon, LucidePackage, LucideTriangleAlert, LucideTruck, LucideUserRound } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { Segments } from '@/components/segments';
import { Change } from '@/components/change';
import { Sparkline } from '@/components/sparkline';
import { Panel } from '@/components/panel';
import { AreaChart } from '@/components/area-chart';
import { Donut } from '@/components/donut';
import { Avatar } from '@/components/avatar';
import { Status } from '@/components/status';
import { Meter } from '@/components/meter';
import {
  lowStock,
  formatWholeMoney,
  categorySales,
  orders,
  formatDate,
  formatMoney,
  activity,
  periods,
  sum,
  customers,
  type PeriodKey,
} from '@/lib/data';

const choices = (Object.keys(periods) as PeriodKey[]).map((value) => ({ value, label: periods[value].label }));

const link = 'font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline';

const activityLook = {
  shipped: { icon: LucideTruck, style: 'bg-good-soft text-good' },
  late: { icon: LucideTriangleAlert, style: 'bg-bad-soft text-bad' },
  stock: { icon: LucidePackage, style: 'bg-warn-soft text-warn' },
  customer: { icon: LucideUserRound, style: 'bg-brand-soft text-brand-strong' },
};

@Component({
  selector: 'app-overview',
  imports: [LucideDynamicIcon, RouterLink, Segments, Change, Sparkline, Panel, AreaChart, Donut, Avatar, Status, Meter],
  host: { class: 'contents' },
  templateUrl: './overview.html',
})
export class Overview {
  protected readonly lowStock = lowStock;
  protected readonly choices = choices;
  protected readonly formatWholeMoney = formatWholeMoney;
  protected readonly categorySales = categorySales;
  protected readonly link = link;
  protected readonly orders = orders;
  protected readonly formatDate = formatDate;
  protected readonly formatMoney = formatMoney;
  protected readonly activity = activity;
  protected readonly activityLook = activityLook;
  protected readonly key = signal<PeriodKey>('week');
  protected readonly p = computed(() => periods[this.key()]);
  protected readonly sales = computed(() => sum(this.p().sales));
  protected readonly salesBefore = computed(() => sum(this.p().salesBefore));
  protected readonly orderCount = computed(() => sum(this.p().orders));
  protected readonly ordersBefore = computed(() => sum(this.p().ordersBefore));
  protected readonly change = computed(() =>
    Math.round(((this.sales() - this.salesBefore()) / this.salesBefore()) * 100),
  );

  protected readonly comparison = computed(
    () => `${Math.abs(this.change())}% ${this.change() >= 0 ? 'more' : 'less'} than the period before`,
  );

  protected readonly late = orders.filter((o) => o.status === 'Late').length;
  protected readonly best = [...customers].sort((a, b) => b.spent - a.spent).slice(0, 4);
  protected readonly figures = computed(() => [
    {
      label: 'Sales',
      value: formatWholeMoney(this.sales()),
      now: this.sales(),
      before: this.salesBefore(),
      line: this.p().sales,
    },
    {
      label: 'Orders',
      value: this.orderCount().toLocaleString('en-US'),
      now: this.orderCount(),
      before: this.ordersBefore(),
      line: this.p().orders,
    },
    {
      label: 'Average order',
      value: formatWholeMoney(this.sales() / this.orderCount()),
      now: this.sales() / this.orderCount(),
      before: this.salesBefore() / this.ordersBefore(),
      line: this.p().sales.map((v, i) => v / this.p().orders[i]),
    },
    {
      label: 'Became late',
      value: String(sum(this.p().late)),
      now: sum(this.p().late),
      before: this.p().lateBefore,
      line: this.p().late,
      lessIsGood: true,
    },
  ]);
}
