import { Component, inject } from '@angular/core';
import { Theme, type ThemeChoice as Choice } from '@/lib/theme';

const choices: { value: Choice; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'Match device' },
];

@Component({
  selector: 'app-theme-choice',
  host: { role: 'radiogroup', 'aria-label': 'Theme', class: 'flex rounded-md bg-sunken p-1' },
  template: `
    @for (item of choices; track item.value) {
      <label
        class="flex-1 cursor-pointer rounded px-3 py-1.5 text-center text-sm font-semibold whitespace-nowrap text-muted has-checked:bg-surface has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-brand"
      >
        <input
          type="radio"
          name="theme"
          [value]="item.value"
          [checked]="theme.choice() === item.value"
          (change)="theme.set(item.value)"
          class="sr-only"
        />
        {{ item.label }}
      </label>
    }
  `,
})
export class ThemeChoice {
  protected readonly choices = choices;
  protected readonly theme = inject(Theme);
}
