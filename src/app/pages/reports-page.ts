import { Component } from '@angular/core';
import { PageTitle } from '@/components/page-title';
import { Reports } from '@/components/reports';

@Component({
  selector: 'app-reports-page',
  imports: [PageTitle, Reports],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="Reports" intro="April to March" />
    <app-reports />
  `,
})
export class ReportsPage {}
