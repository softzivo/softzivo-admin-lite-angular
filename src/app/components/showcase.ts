import { Component, signal } from '@angular/core';
import {
  LucideCircleCheck,
  LucideDynamicIcon,
  LucideInfo,
  LucideTrash2,
  LucideTriangleAlert,
  LucideUpload,
} from '@lucide/angular';
import { Panel } from '@/components/panel';
import { Button } from '@/components/button';
import { Badge } from '@/components/badge';
import { Avatar } from '@/components/avatar';
import { Control, Field } from '@/components/field';
import { Dialog } from '@/components/dialog';
import { Toast } from '@/components/toast';
import { Segments } from '@/components/segments';
import { Meter } from '@/components/meter';
import { Tabs } from '@/components/tabs';
import type { Tone } from '@/lib/ui';

const notes = [
  { icon: LucideInfo, tone: 'bg-brand-soft text-brand-strong', text: 'The price list changes on Monday.' },
  { icon: LucideCircleCheck, tone: 'bg-good-soft text-good', text: 'The order was sent to the warehouse.' },
  {
    icon: LucideTriangleAlert,
    tone: 'bg-bad-soft text-bad',
    text: 'The label printer has no paper. Add paper and try again.',
  },
];

const labels: { tone: Tone; text: string }[] = [
  { tone: 'brand', text: 'New' },
  { tone: 'good', text: 'Paid' },
  { tone: 'warn', text: 'Low' },
  { tone: 'bad', text: 'Late' },
  { tone: 'quiet', text: 'Draft' },
];

@Component({
  selector: 'app-showcase',
  imports: [
    LucideUpload,
    LucideTrash2,
    LucideDynamicIcon,
    Panel,
    Button,
    Badge,
    Avatar,
    Control,
    Field,
    Dialog,
    Toast,
    Segments,
    Meter,
    Tabs,
  ],
  host: { class: 'grid gap-4 lg:grid-cols-2 xl:gap-5' },
  templateUrl: './showcase.html',
})
export class Showcase {
  protected readonly labels = labels;
  protected readonly notes = notes;
  protected readonly size = signal('m');
  protected readonly asking = signal(false);
  protected readonly toast = signal('');
}
