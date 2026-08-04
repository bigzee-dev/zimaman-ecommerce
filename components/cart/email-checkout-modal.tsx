'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { createEmailOrderMessage, SALES_EMAIL } from 'lib/email';
import type { Cart } from 'lib/shopify/types';
import type { PaymentMethod } from 'lib/constants';
import { useState } from 'react';

export default function EmailCheckoutModal({
  cart,
  paymentMethod
}: {
  cart: Cart;
  paymentMethod: PaymentMethod | undefined;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const message = paymentMethod ? createEmailOrderMessage(cart, paymentMethod) : '';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        disabled={!paymentMethod}
        onClick={() => setIsOpen(true)}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-800 p-3 text-center text-sm font-medium text-white opacity-90 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-100 dark:text-black"
      >
        Checkout with Email
      </button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="w-[90vw] max-w-md">
          <DialogHeader>
            <DialogTitle>Checkout with Email</DialogTitle>
          </DialogHeader>
          <p className="text-sm font-medium">
            Email to: <span className="font-normal">{SALES_EMAIL}</span>
          </p>
          <textarea
            readOnly
            value={message}
            rows={10}
            className="w-full resize-none rounded-md border border-neutral-300 bg-neutral-50 p-3 text-sm text-black dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white opacity-90 hover:opacity-100"
            >
              {copied ? 'Copied!' : 'Copy Order'}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
