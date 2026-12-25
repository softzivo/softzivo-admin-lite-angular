import { Component } from '@angular/core';
import { PageTitle } from '@/components/page-title';
import { Showcase } from '@/components/showcase';

@Component({
  selector: 'app-components-page',
  imports: [PageTitle, Showcase],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="Components" intro="The parts every page is built from. Copy what you need." />
    <app-showcase />
  `,
})
export class ComponentsPage {}
