import { Component, computed, input } from '@angular/core';

const avatarColors = ['#0a6570', '#9a5b13', '#a8412d', '#456a80', '#5d5a8a', '#2d6b45'];

@Component({
  selector: 'app-avatar',
  host: {
    'aria-hidden': 'true',
    '[style.background]': 'color()',
    class: 'grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.8125rem] font-bold text-white',
  },
  template: `
    {{ initials() }}
  `,
})
export class Avatar {
  readonly name = input.required<string>();

  protected readonly initials = computed(() =>
    this.name()
      .split(' ')
      .filter((w) => /\p{L}/u.test(w))
      .map((w) => w[0])
      .slice(0, 2)
      .join(''),
  );

  protected readonly color = computed(
    () => avatarColors[(this.name().length * 5 + this.name().charCodeAt(0)) % avatarColors.length],
  );
}
