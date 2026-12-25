import { Directive, input } from '@angular/core';
import { buttonStyles } from '@/lib/ui';

/** The look of a button. Also for links: `<a appButton routerLink="/orders">`. */
@Directive({ selector: 'button[appButton], a[appButton]', host: { '[class]': 'styles[variant()]' } })
export class Button {
  readonly variant = input<keyof typeof buttonStyles>('primary');
  protected readonly styles = buttonStyles;
}
