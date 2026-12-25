import { Component } from '@angular/core';
import { LucideTruck } from '@lucide/angular';
import { PageTitle } from '@/components/page-title';
import { Panel } from '@/components/panel';
import { deliveries } from '@/lib/data';

const TODAY = 12;

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// March 2026 starts on a Sunday, so six empty days come first.

const EMPTY = 6;

const cells = Array.from({ length: 42 }, (_, i) => i - EMPTY + 1);

@Component({
  selector: 'app-deliveries-page',
  imports: [LucideTruck, PageTitle, Panel],
  host: { class: 'contents' },
  templateUrl: './deliveries-page.html',
})
export class DeliveriesPage {
  protected readonly weekdays = weekdays;
  protected readonly cells = cells;
  protected readonly TODAY = TODAY;
  protected readonly deliveries = deliveries;
  protected readonly next = deliveries.filter((d) => d.day >= TODAY).slice(0, 5);
}
