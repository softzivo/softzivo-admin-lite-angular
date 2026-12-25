import { Component } from '@angular/core';
import { LucideMail } from '@lucide/angular';
import { PageTitle } from '@/components/page-title';
import { Avatar } from '@/components/avatar';
import { formatWholeMoney, customers } from '@/lib/data';

@Component({
  selector: 'app-customers-page',
  imports: [LucideMail, PageTitle, Avatar],
  host: { class: 'contents' },
  templateUrl: './customers-page.html',
})
export class CustomersPage {
  protected readonly formatWholeMoney = formatWholeMoney;
  protected readonly rows = [...customers].sort((a, b) => b.spent - a.spent);
}
