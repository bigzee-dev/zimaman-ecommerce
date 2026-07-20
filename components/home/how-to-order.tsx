import { notoSans } from '@/app/fonts';
import Link from 'next/link';

const PHONE = '+267 75847845';
const PHONE_LINK = 'tel:+26775847845';
const EMAIL = 'sales@zimapackaging.co.bw';
const EMAIL_LINK = 'mailto:sales@zimapackaging.co.bw';

export default function HowToOrder() {
  return (
    <div className="w-full border-b border-t border-border bg-darker">
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Top Container - How to Order */}
        <div className="grid grid-cols-1">
          <div className="space-y-8">
            <h2 className="font-heading text-2xl font-semibold md:text-3xl dark:text-neutral-300">
              How to order from us:
            </h2>
            <div className="grid w-full grid-cols-2 gap-x-16 gap-y-6">
              {[
                {
                  step: 1,
                  title: 'Browse Our Products',
                  description:
                    'Explore our wide selection of high-quality products and find exactly what you need for your home or business.'
                },
                {
                  step: 2,
                  title: 'Contact Us',
                  description:
                    'Select your desired items, choose quantities, and add them to your shopping cart. Review your selections before checkout.'
                },
                {
                  step: 3,
                  title: 'Make Payment',
                  description:
                    'Provide your shipping information and payment details through our secure checkout process. We accept all major payment methods.'
                },
                {
                  step: 4,
                  title: 'Receive Your Order',
                  description:
                    'Sit back and relax while we prepare and ship your order. Track your package and receive it at your doorstep within 2-5 business days.'
                }
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="text-xl font-semibold dark:text-red-700">{item.step}.</div>
                  <div className="mt-0.5">
                    <h3
                      className={` ${notoSans.className} mb-1 font-semibold dark:text-neutral-300`}
                    >
                      {item.title}
                    </h3>
                    <p className="font-content text-sm dark:text-neutral-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Phone + Email */}
        <div className="border-ink-200 dark:border-ink-800 mt-8 grid gap-0 border lg:grid-cols-2">
          <Link
            href={PHONE_LINK}
            className="bg-cream-50 hover:bg-cream-100/60 dark:bg-ink-950 dark:hover:bg-ink-900/60 group relative flex items-center gap-5 p-6 transition sm:p-7"
          >
            <span className="border-ink-200 group-hover:border-clay-500 bg-clay-500 text-cream-50 dark:border-ink-700 dark:text-clay-200 grid h-12 w-12 shrink-0 place-items-center rounded-full border transition">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="flex-1">
              <div className="text-ink-500 dark:text-ink-300 font-mono text-[10px] uppercase tracking-widest">
                Call us
              </div>
              <div className="font-display text-ink-900 dark:text-cream-100 mt-1 text-xl font-medium tracking-tight">
                {PHONE}
              </div>
            </div>
            <svg
              className="text-ink-400 group-hover:text-clay-600 dark:text-ink-500 h-4 w-4 transition group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href={EMAIL_LINK}
            className="border-ink-200 bg-cream-50 hover:bg-cream-100/60 dark:border-ink-800 dark:bg-ink-950 dark:hover:bg-ink-900/60 group relative flex items-center gap-5 border-t p-6 transition sm:p-7 lg:border-l lg:border-t-0"
          >
            <span className="border-ink-200 bg-clay-500 text-cream-50 dark:border-ink-700 dark:text-forest-200 dark:group-hover:border-forest-400 dark:group-hover:bg-forest-400 dark:group-hover:text-ink-950 grid h-12 w-12 shrink-0 place-items-center rounded-full border transition">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </span>
            <div className="flex-1">
              <div className="text-ink-500 dark:text-ink-300 font-mono text-[10px] uppercase tracking-widest">
                Email us
              </div>
              <div className="font-display text-ink-900 dark:text-cream-100 mt-1 text-xl font-medium tracking-tight">
                {EMAIL}
              </div>
            </div>
            <svg
              className="text-ink-400 group-hover:text-forest-700 dark:text-ink-500 h-4 w-4 transition group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Office strip */}
        <div className="border-ink-300 bg-cream-50/60 dark:border-ink-700 dark:bg-ink-900/40 mt-8 flex flex-col items-center justify-between gap-3 border border-dashed px-6 py-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="border-ink-700 bg-clay-50 text-clay-700 dark:bg-clay-900/60 dark:text-clay-300 grid h-12 w-12 place-items-center rounded-full border">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </span>
            <div>
              <div className="text-ink-500 dark:text-ink-300 font-mono text-[10px] uppercase tracking-widest">
                Visit our shop
              </div>
              <div className="font-display text-ink-900 dark:text-cream-100 text-base font-medium">
                Ema Re Je Complex, Boseja · Maun, Botswana
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
