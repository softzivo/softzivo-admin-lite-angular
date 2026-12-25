import { Component, input } from '@angular/core';
import { Badge } from '@/components/badge';
import { statusTones } from '@/lib/ui';

@Component({
  selector: 'app-status',
  imports: [Badge],
  template: '<app-badge [tone]="tones[value()]">{{ value() }}</app-badge>',
})
export class Status {
  readonly value = input.required<keyof typeof statusTones>();
  protected readonly tones = statusTones;
}
