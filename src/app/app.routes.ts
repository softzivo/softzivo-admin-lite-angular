import type { CanMatchFn, Routes } from '@angular/router';
import { Shell } from '@/components/shell';
import { invoices, orders } from '@/lib/data';

/** Lets a page open only for an id in the list. Any other id shows the 404 page. */
const known =
  (list: { id: string }[]): CanMatchFn =>
  (_route, segments) =>
    list.some((x) => x.id === segments.at(-1)?.path);

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('@/pages/overview-page').then((m) => m.OverviewPage) },
      { path: 'orders', title: 'Orders', loadComponent: () => import('@/pages/orders-page').then((m) => m.OrdersPage) },
      {
        path: 'orders/new',
        title: 'New order',
        loadComponent: () => import('@/pages/new-order-page').then((m) => m.NewOrderPage),
      },
      {
        path: 'orders/:id',
        title: 'Order',
        canMatch: [known(orders)],
        loadComponent: () => import('@/pages/order-page').then((m) => m.OrderPage),
      },
      {
        path: 'products',
        title: 'Products',
        loadComponent: () => import('@/pages/products-page').then((m) => m.ProductsPage),
      },
      {
        path: 'customers',
        title: 'Customers',
        loadComponent: () => import('@/pages/customers-page').then((m) => m.CustomersPage),
      },
      {
        path: 'invoices',
        title: 'Invoices',
        loadComponent: () => import('@/pages/invoices-page').then((m) => m.InvoicesPage),
      },
      {
        path: 'invoices/:id',
        title: 'Invoice',
        canMatch: [known(invoices)],
        loadComponent: () => import('@/pages/invoice-page').then((m) => m.InvoicePage),
      },
      {
        path: 'deliveries',
        title: 'Deliveries',
        loadComponent: () => import('@/pages/deliveries-page').then((m) => m.DeliveriesPage),
      },
      {
        path: 'reports',
        title: 'Reports',
        loadComponent: () => import('@/pages/reports-page').then((m) => m.ReportsPage),
      },
      {
        path: 'components',
        title: 'Components',
        loadComponent: () => import('@/pages/components-page').then((m) => m.ComponentsPage),
      },
      {
        path: 'settings',
        title: 'Settings',
        loadComponent: () => import('@/pages/settings-page').then((m) => m.SettingsPage),
      },
    ],
  },
  { path: 'login', title: 'Sign in', loadComponent: () => import('@/pages/login-page').then((m) => m.LoginPage) },
  {
    path: 'register',
    title: 'Create an account',
    loadComponent: () => import('@/pages/register-page').then((m) => m.RegisterPage),
  },
  {
    path: 'forgot-password',
    title: 'Forgot password',
    loadComponent: () => import('@/pages/forgot-password-page').then((m) => m.ForgotPasswordPage),
  },
  { path: '**', title: 'Page not found', loadComponent: () => import('@/pages/not-found').then((m) => m.NotFound) },
];
