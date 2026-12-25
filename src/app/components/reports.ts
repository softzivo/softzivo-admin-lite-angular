import { Component } from '@angular/core';
import { Panel } from '@/components/panel';
import { AreaChart } from '@/components/area-chart';
import { Columns } from '@/components/columns';
import { Donut } from '@/components/donut';
import { BarList } from '@/components/bar-list';
import { formatWholeMoney, sum, categorySales, periods, customers } from '@/lib/data';

@Component({
  selector: 'app-reports',
  imports: [Panel, AreaChart, Columns, Donut, BarList],
  host: { class: 'grid gap-4 lg:grid-cols-2 xl:gap-5' },
  templateUrl: './reports.html',
})
export class Reports {
  protected readonly formatWholeMoney = formatWholeMoney;
  protected readonly sum = sum;
  protected readonly categorySales = categorySales;
  protected readonly sales = periods.year.sales;
  protected readonly salesBefore = periods.year.salesBefore;
  protected readonly orders = periods.year.orders;
  protected readonly ticks = periods.year.ticks;
  protected readonly best = this.ticks[this.sales.indexOf(Math.max(...this.sales))];
  protected readonly byCountry = [...customers]
    .sort((a, b) => b.spent - a.spent)
    .map((c) => ({ name: c.country, value: c.spent }));

  protected readonly growth = Math.round((sum(this.sales) / sum(this.salesBefore) - 1) * 100);
  protected readonly drivetrain = Math.round((categorySales[0].value / sum(categorySales.map((c) => c.value))) * 100);
}
