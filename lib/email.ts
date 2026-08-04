import { DEFAULT_OPTION, PAYMENT_METHODS, type PaymentMethod } from './constants';
import type { Cart } from './shopify/types';

export const SALES_EMAIL = 'sales@zimpackaging.co.bw';

function formatMoney(amount: string, currencyCode: string): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: currencyCode,
    currencyDisplay: 'narrowSymbol'
  }).format(parseFloat(amount));
}

export function createEmailOrderMessage(cart: Cart, paymentMethod: PaymentMethod): string {
  const lines = cart.lines.map((item, index) => {
    const variantLabel =
      item.merchandise.title !== DEFAULT_OPTION ? ` (${item.merchandise.title})` : '';
    const lineTotal = formatMoney(
      item.cost.totalAmount.amount,
      item.cost.totalAmount.currencyCode
    );

    return `${index + 1}. ${item.merchandise.product.title}${variantLabel} x${item.quantity} - ${lineTotal}`;
  });

  const total = formatMoney(cart.cost.totalAmount.amount, cart.cost.totalAmount.currencyCode);
  const paymentLabel = PAYMENT_METHODS.find((method) => method.value === paymentMethod)!.label;

  return [
    "Hi, I'd like to place the following order:",
    '',
    ...lines,
    '',
    `Total: ${total}`,
    `Payment Method: ${paymentLabel}`
  ].join('\n');
}
