import { Component, input } from '@angular/core';
import { tones, type Tone } from '@/lib/ui';

@Component({
  selector: 'app-badge',
  host: {
    class: 'inline-block rounded-md px-2 py-0.5 text-sm font-semibold whitespace-nowrap',
    '[class]': 'tones[tone()]',
  },
  template: '<ng-content />',
})
export class Badge {
  readonly tone = input<Tone>('quiet');
  protected readonly tones = tones;
}
