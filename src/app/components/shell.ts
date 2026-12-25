import { Component, signal } from '@angular/core';
import {
  LucideBell,
  LucideCalendarDays,
  LucideChartColumn,
  LucideChevronDown,
  LucideDynamicIcon,
  LucideFileText,
  LucideHouse,
  type LucideIcon,
  LucideLayoutGrid,
  LucideLogOut,
  LucideMenu,
  LucidePackage,
  LucidePlus,
  LucideSettings,
  LucideShoppingCart,
  LucideTriangleAlert,
  LucideTruck,
  LucideUsers,
  LucideX,
} from '@lucide/angular';
import { Button } from '@/components/button';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Logo } from '@/components/logo';
import { Search } from '@/components/search';
import { ThemeButton } from '@/components/theme-button';
import { Popover } from '@/components/popover';
import { Avatar } from '@/components/avatar';
import { orders } from '@/lib/data';

const open = orders.filter((o) => o.status === 'New' || o.status === 'Late').length;

const menu: { title: string; links: { href: string; label: string; icon: LucideIcon; count?: number }[] }[] = [
  {
    title: 'Work',
    links: [
      { href: '/', label: 'Overview', icon: LucideHouse },
      { href: '/orders', label: 'Orders', icon: LucideShoppingCart, count: open },
      { href: '/products', label: 'Products', icon: LucidePackage },
      { href: '/customers', label: 'Customers', icon: LucideUsers },
      { href: '/invoices', label: 'Invoices', icon: LucideFileText },
      { href: '/deliveries', label: 'Deliveries', icon: LucideCalendarDays },
    ],
  },
  {
    title: 'More',
    links: [
      { href: '/reports', label: 'Reports', icon: LucideChartColumn },
      { href: '/components', label: 'Components', icon: LucideLayoutGrid },
      { href: '/settings', label: 'Settings', icon: LucideSettings },
    ],
  },
];

const notices = [
  {
    icon: LucideTriangleAlert,
    style: 'bg-bad-soft text-bad',
    text: 'W-2477 is late',
    note: 'Harbour Cycles, Cork',
    href: '/orders/W-2477',
  },
  {
    icon: LucidePackage,
    style: 'bg-warn-soft text-warn',
    text: 'Only 6 chains left',
    note: '11-speed, usually 80',
    href: '/products',
  },
  {
    icon: LucideTruck,
    style: 'bg-good-soft text-good',
    text: 'Two vans leave today',
    note: 'Lyon and Rome, Cork',
    href: '/deliveries',
  },
];

const iconButton = 'relative grid h-10 w-10 place-items-center rounded-lg hover:bg-sunken';

@Component({
  selector: 'app-shell',
  imports: [
    Button,
    LucideX,
    LucideDynamicIcon,
    LucideMenu,
    LucideBell,
    LucideChevronDown,
    LucideSettings,
    LucideLogOut,
    LucidePlus,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    Logo,
    Search,
    ThemeButton,
    Popover,
    Avatar,
  ],
  host: { class: 'block min-h-dvh lg:grid lg:grid-cols-[14.75rem_minmax(0,1fr)]' },
  templateUrl: './shell.html',
})
export class Shell {
  protected readonly menu = menu;
  protected readonly iconButton = iconButton;
  protected readonly notices = notices;
  protected readonly shown = signal(false);
}
