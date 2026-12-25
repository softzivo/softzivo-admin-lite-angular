import { Component } from '@angular/core';
import { Overview } from '@/components/overview';

@Component({
  selector: 'app-overview-page',
  imports: [Overview],
  host: { class: 'contents' },
  template: `
    <app-overview />
  `,
})
export class OverviewPage {}
