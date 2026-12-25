import { Component, computed, signal } from '@angular/core';
import { form, FormField, FormRoot, required, validate } from '@angular/forms/signals';
import { Button } from '@/components/button';
import { Control, Field } from '@/components/field';
import { customers } from '@/lib/data';

const empty = { customer: '', part: '', quantity: '', ship: '' };

@Component({
  selector: 'app-new-order-form',
  imports: [Button, Control, Field, FormField, FormRoot],
  host: { class: 'contents' },
  template: `
    <form [formRoot]="order" class="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
      <div role="status">
        @if (created()) {
          <p class="mb-6 rounded-md bg-good-soft px-4 py-3 font-semibold text-good">
            Order created for {{ created() }}.
          </p>
        }
      </div>
      <div class="grid gap-5 sm:grid-cols-2">
        <app-field for="customer" label="Customer" [error]="errors().customer" class="sm:col-span-2">
          <select appControl [formField]="order.customer">
            <option value="">Choose a customer</option>
            @for (c of customers; track c.name) {
              <option [value]="c.name">{{ c.name }}, {{ c.city }}</option>
            }
          </select>
        </app-field>
        <app-field for="part" label="Part" hint="Name or part number" [error]="errors().part" class="sm:col-span-2">
          <input appControl [formField]="order.part" />
        </app-field>
        <app-field for="quantity" label="Quantity" [error]="errors().quantity">
          <input appControl [formField]="order.quantity" inputmode="numeric" />
        </app-field>
        <app-field for="ship" label="Ship by" [error]="errors().ship">
          <input appControl [formField]="order.ship" type="date" />
        </app-field>
      </div>
      <button appButton type="submit" class="mt-7">Create order</button>
    </form>
  `,
})
export class NewOrderForm {
  protected readonly customers = customers;
  protected readonly created = signal('');
  private readonly tried = signal(false);
  protected readonly order = form(
    signal({ ...empty }),
    (path) => {
      required(path.customer, { message: 'Choose who the order is for.' });
      validate(path.part, ({ value }) =>
        value().trim() ? undefined : { kind: 'part', message: 'Enter a part name or number.' },
      );
      validate(path.quantity, ({ value }) =>
        /^[1-9]\d*$/.test(value().trim())
          ? undefined
          : { kind: 'quantity', message: 'Enter a whole number, 1 or more.' },
      );
      required(path.ship, { message: 'Choose a ship date.' });
    },
    {
      submission: {
        action: async (order) => {
          // Send the values to your API here, then show its answer.
          this.created.set(order.customer().value());
          this.tried.set(false);
          order().reset({ ...empty });
        },
        onInvalid: (order) => {
          this.created.set('');
          this.tried.set(true);
          order().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  /** The first message of each field, shown once the person has tried to send the form. */
  protected readonly errors = computed(() => {
    const { customer, part, quantity, ship } = this.order;
    const message = (field: typeof part) => (this.tried() ? field().errors()[0]?.message : undefined);
    return { customer: message(customer), part: message(part), quantity: message(quantity), ship: message(ship) };
  });
}
