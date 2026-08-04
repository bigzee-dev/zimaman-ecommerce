import { PAYMENT_METHODS, type PaymentMethod } from './constants';
import { DEFAULT_OPTION } from './constants';
import type { Cart } from './shopify/types';

export const WHATSAPP_NUMBER = '26775847845';

function formatMoney(amount: string, currencyCode: string): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: currencyCode,
    currencyDisplay: 'narrowSymbol'
  }).format(parseFloat(amount));
}

export function createWhatsAppOrderMessage(cart: Cart, paymentMethod: PaymentMethod): string {
  const lines = cart.lines.map((item) => {
    const variantLabel =
      item.merchandise.title !== DEFAULT_OPTION ? ` (${item.merchandise.title})` : '';
    const lineTotal = formatMoney(item.cost.totalAmount.amount, item.cost.totalAmount.currencyCode);

    return `• *${item.merchandise.product.title}*${variantLabel} x${item.quantity} — ${lineTotal}`;
  });

  const total = formatMoney(cart.cost.totalAmount.amount, cart.cost.totalAmount.currencyCode);
  const paymentLabel = PAYMENT_METHODS.find((method) => method.value === paymentMethod)!.label;

  return [
    "Hi! I'd like to place the following order:",
    '',
    ...lines,
    '',
    `Total: *${total}*`,
    `Payment Method:*${paymentLabel}*`
  ].join('\n');
}

export function getWhatsAppCheckoutUrl(cart: Cart, paymentMethod: PaymentMethod): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(createWhatsAppOrderMessage(cart, paymentMethod))}`;
}
