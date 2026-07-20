import Link from 'next/link';

const WHATSAPP_NUMBER = '26775847845';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'd like to place an order."
)}`;
const FACEBOOK_LINK = 'https://facebook.com/zimapackagingbw';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-24 overflow-hidden py-16 sm:pb-16 sm:pt-12 dark:bg-darker"
    >
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="tracking-editorial text-ink-900 dark:text-cream-100 mt-4 text-balance text-center font-heading text-4xl font-semibold leading-[1] sm:text-5xl lg:text-5xl">
            However you like to chat — we're here.
          </h2>
        </div>

        {/* WhatsApp + Facebook editorial cards */}
        <div className="border-ink-200 dark:border-ink-800 mt-14 grid gap-0 border lg:grid-cols-2">
          {/* WhatsApp */}
          <Link
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate overflow-hidden bg-gradient-to-br from-[#25D366] via-[#1FAE54] to-[#0E6234] p-8 text-white transition sm:p-10"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -bottom-20 -left-12 h-60 w-60 rounded-full bg-emerald-200/20 blur-3xl" />

            {/* Faux chat bubble */}
            <div className="pointer-events-none absolute right-5 top-8 hidden w-44 rotate-2 sm:block">
              <div className="rounded-2xl rounded-br-sm bg-white/95 px-3.5 py-2.5 text-xs font-medium text-emerald-800 shadow-lg">
                Hi! I'd like to order 👋
              </div>
              <div className="ml-4 mt-2 rounded-2xl rounded-tr-sm bg-emerald-800/85 px-3.5 py-2.5 text-xs font-medium text-white shadow-lg">
                Of course — let's go ✨
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#25D366] shadow-lg">
                  <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor">
                    <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39-.078 0-.16-.04-.24-.085-.6-.337-1.94-.998-2.965-1.927-.27-.247-.51-.521-.71-.81-.74-1.07-.74-1.07-.31-1.85.18-.33.45-.79.6-1.13.15-.34.05-.66-.04-.83-.09-.18-.84-2.04-1.16-2.78-.32-.74-.66-.65-.9-.65-.23 0-.5-.03-.77-.03s-.7.09-1.06.5c-.36.41-1.38 1.35-1.38 3.28 0 1.93 1.4 3.8 1.6 4.06.2.27 2.76 4.2 6.69 5.89.93.4 1.66.64 2.22.82 1.93.61 3.69.52 5.08.31.74-.11 2.28-.93 2.6-1.84.32-.91.32-1.69.23-1.84-.1-.16-.36-.27-.75-.45-.39-.18-2.32-1.15-2.68-1.28-.36-.13-.62-.19-.88.19zM16.013 0C7.17 0 0 7.17 0 16.013c0 2.766.713 5.366 1.966 7.626L0 32l8.626-1.92C10.732 31.28 13.28 32 16.013 32 24.83 32 32 24.83 32 16.013 32 7.17 24.83 0 16.013 0zm.013 29.027c-2.452 0-4.733-.706-6.66-1.92L4 28.467l1.426-5.226c-1.4-2.04-2.226-4.467-2.226-7.094 0-6.967 5.66-12.627 12.626-12.627 6.967 0 12.627 5.66 12.627 12.627 0 6.966-5.66 12.88-12.4 12.88z" />
                  </svg>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-200" />
                  </span>
                  Online
                </span>
              </div>

              <h3 className="font-display tracking-editorial mt-12 text-4xl font-semibold sm:text-5xl">
                Chat on <span className="font-normal italic">WhatsApp</span>
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-50/85">
                The fastest way to reach us. Send us your order and our team will get back to you.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-emerald-700 transition group-hover:scale-[1.02] group-hover:bg-emerald-50">
                +267 75847845
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Facebook */}
          <Link
            href={FACEBOOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="border-ink-200 dark:border-ink-800 group relative isolate overflow-hidden border-t bg-gradient-to-br from-[#1877F2] via-[#1465D8] to-[#0B3D8A] p-8 text-white transition sm:p-10 lg:border-l lg:border-t-0"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -bottom-20 -left-12 h-60 w-60 rounded-full bg-sky-200/20 blur-3xl" />

            {/* Faux post card */}
            <div className="pointer-events-none absolute right-5 top-6 hidden w-48 -rotate-3 rounded-2xl bg-white/95 p-3 text-slate-800 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <div className="bg-clay-500 text-cream-50 grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold">
                  ZP
                </div>
                <div className="text-[10px] leading-tight">
                  <div className="font-semibold">Zima Packaging</div>
                  <div className="text-slate-500">Sponsored · 🌍</div>
                </div>
              </div>
              <p className="mt-2 text-[10px] leading-snug text-slate-700">
                Apply in 5 minutes. Paid in 60. ✨
              </p>
              <div className="mt-2 flex items-center gap-3 border-t pt-1.5 text-[9px] font-semibold text-slate-500">
                <span>👍 1.2k</span>
                <span>💬 84</span>
                <span>↗ Share</span>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#1877F2] shadow-lg">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
                  ★ 10k+ followers
                </span>
              </div>

              <h3 className="font-display tracking-editorial mt-12 text-4xl font-semibold sm:text-5xl">
                Follow on <span className="font-normal italic">Facebook</span>
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-sky-50/85">
                New products, customer stories and exclusive offers from our Maun team.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#1877F2] transition group-hover:scale-[1.02] group-hover:bg-sky-50">
                @zimapackagingbw
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
