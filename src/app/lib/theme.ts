import { DOCUMENT, inject, Service, signal } from '@angular/core';

export type ThemeChoice = 'light' | 'dark' | 'system';

const KEY = 'theme';

/** Light, dark or the setting of the device. index.html sets the first colors before Angular loads. */
@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly darkDevice = matchMedia('(prefers-color-scheme: dark)');

  /** What the person chose. */
  readonly choice = signal<ThemeChoice>(this.saved());

  constructor() {
    this.darkDevice.addEventListener('change', () => this.paint());
  }

  set(choice: ThemeChoice) {
    this.choice.set(choice);
    if (choice === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
    this.paint();
  }

  /** Switches between light and dark. "Match device" is on the settings page. */
  toggle() {
    this.set(this.document.documentElement.dataset['theme'] === 'dark' ? 'light' : 'dark');
  }

  private saved(): ThemeChoice {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  }

  private paint() {
    const dark = this.choice() === 'dark' || (this.choice() === 'system' && this.darkDevice.matches);
    this.document.documentElement.dataset['theme'] = dark ? 'dark' : 'light';
  }
}
