import { Component } from '@angular/core';
import { PageTitle } from '@/components/page-title';
import { ThemeChoice } from '@/components/theme-choice';
import { SettingsForm } from '@/components/settings-form';

@Component({
  selector: 'app-settings-page',
  imports: [PageTitle, ThemeChoice, SettingsForm],
  host: { class: 'contents' },
  template: `
    <app-page-title heading="Settings" />
    <div class="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
      <section aria-labelledby="look" class="mb-10">
        <h2 id="look" class="mb-4 text-lg font-semibold">Theme</h2>
        <app-theme-choice />
      </section>
      <app-settings-form />
    </div>
  `,
})
export class SettingsPage {}
