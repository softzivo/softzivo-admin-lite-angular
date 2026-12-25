import { Component, inject } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { Theme } from '@/lib/theme';

@Component({
  selector: 'button[appThemeButton]',
  imports: [LucideMoon, LucideSun],
  host: { type: 'button', 'aria-label': 'Switch between light and dark', '(click)': 'theme.toggle()' },
  template: `
    <svg lucideMoon aria-hidden="true" class="h-5 w-5 in-data-[theme=dark]:hidden" />
    <svg lucideSun aria-hidden="true" class="hidden h-5 w-5 in-data-[theme=dark]:block" />
  `,
})
export class ThemeButton {
  protected readonly theme = inject(Theme);
}
