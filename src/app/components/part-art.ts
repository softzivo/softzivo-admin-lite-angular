import { Component, input } from '@angular/core';
import type { PartKind } from '@/lib/data';

const backs: Record<PartKind, string> = {
  chain: '#cfe3e4',
  brake: '#f3ddd6',
  tyre: '#dfe6e9',
  wheel: '#d3e7e8',
  pedal: '#fbe9c8',
  light: '#dedcec',
};

/** Points on a circle around the middle of the picture. */
const ring = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return { x: +(60 + Math.cos(a) * radius).toFixed(1), y: +(60 + Math.sin(a) * radius).toFixed(1) };
  });

/** A small drawing of a part. Swap it for your own product photos. */
@Component({ selector: 'app-part-art', host: { class: 'block' }, templateUrl: './part-art.html' })
export class PartArt {
  readonly kind = input.required<PartKind>();
  protected readonly backs = backs;
  protected readonly holes = ring(16, 38);
  protected readonly arms = ring(6, 32);
  protected readonly treads = ring(26, 41);
  protected readonly spokes = ring(20, 40);
}
