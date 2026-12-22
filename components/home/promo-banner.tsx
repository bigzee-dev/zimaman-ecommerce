import Image from 'next/image';

import { whiteBtn } from '@/app/ui/custom-classes';
import Link from 'next/link';

export default function PromoBanner() {
  return (
    <div className="mx-auto max-w-7xl px-2 pb-0 pt-2 md:pb-10 md:pt-10">
      <div className="rounded-xl bg-indigo-800 dark:bg-red-600/50">
        <div className="relative overflow-hidden rounded-xl border border-neutral-700 bg-gradient-to-br from-blue-900/50 via-blue-800/20 to-yellow-900/50 px-2 py-2 md:px-10 md:py-3">
          {/* Ambient background glows */}
          <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-red-900/20 blur-3xl" />
          <div className="pointer-events-none absolute -top-8 right-24 h-48 w-48 rounded-full bg-blue-900/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-8 h-40 w-40 rounded-full bg-yellow-900/15 blur-2xl" />

          <div className="relative grid grid-cols-1 items-center gap-8 px-6 pb-0 pt-8 md:grid-cols-2 md:px-8 md:py-8">
            {/* ── Left — Text Content ── */}
            <div>
              {/* Headline */}
              <h2
                className={`mb-4 font-heading text-5xl font-bold leading-[1.15] text-neutral-200 md:text-7xl`}
              >
                Stock Up &amp; <br />
                <span className="">Save 15%</span>
              </h2>

              {/* Body */}
              <p className="mb-6 max-w-sm font-content text-sm leading-relaxed text-neutral-400">
                This August only - get{' '}
                <span className="font-semibold text-neutral-200">15% off</span> your entire order.
              </p>

              {/* shop now btn */}
              <div className="mt-12">
                <Link className={`${whiteBtn} !min-w-[200px] !py-3 !text-base`} href="/search">
                  Shop Now{' '}
                  <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>

            {/* ── Right — Isometric Box Illustration ── */}
            <div className="relative flex min-h-[270px] items-center justify-center md:min-h-[320px]">
              <Image
                src="/happylady.png"
                alt="Isometric illustration of stacked boxes with a 15% off badge"
                width={1500}
                height={1000}
                className="relative z-10 w-full max-w-[300px] md:max-w-[550px]"
              />
              <svg
                viewBox="0 0 280 210"
                className="absolute left-1/2 top-0 z-0 w-full max-w-[300px] -translate-x-1/2 md:max-w-[550px]"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="pb-red-glow" cx="50%" cy="55%" r="50%">
                    <stop offset="0%" stopColor="#7f1d1d" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="pb-gold-glow" cx="70%" cy="65%" r="40%">
                    <stop offset="0%" stopColor="#78350f" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient glows */}
                <ellipse cx="140" cy="130" rx="130" ry="85" fill="url(#pb-red-glow)" />
                <ellipse cx="200" cy="160" rx="80" ry="55" fill="url(#pb-gold-glow)" />

                {/* Label on right face */}
                <rect x="152" y="76" width="22" height="14" rx="1" fill="#b91c1c" />
                <line
                  x1="155"
                  y1="81"
                  x2="171"
                  y2="81"
                  stroke="#fca5a5"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
                <line
                  x1="155"
                  y1="85"
                  x2="168"
                  y2="85"
                  stroke="#fca5a5"
                  strokeWidth="0.8"
                  strokeOpacity="0.4"
                />

                {/* ── Discount badge ── */}
                <circle cx="218" cy="36" r="33" fill="#dc2626" />
                <circle
                  cx="218"
                  cy="36"
                  r="28"
                  fill="none"
                  stroke="#fca5a5"
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                  strokeDasharray="3 2.5"
                />
                <text
                  x="218"
                  y="29"
                  textAnchor="middle"
                  fontSize="20"
                  fontWeight="bold"
                  fill="white"
                  fontFamily="Georgia, serif"
                >
                  15%
                </text>
                <text
                  x="218"
                  y="49"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#fecaca"
                  fontFamily="sans-serif"
                  letterSpacing="2.5"
                >
                  OFF
                </text>
                <line
                  x1="192"
                  y1="54"
                  x2="200"
                  y2="48"
                  stroke="#dc2626"
                  strokeWidth="1.2"
                  strokeOpacity="0.4"
                />
                <circle cx="192" cy="54" r="2" fill="#dc2626" fillOpacity="0.5" />

                {/* ── Sparkles ── */}
                <g transform="translate(42,26)">
                  <line
                    x1="0"
                    y1="-7"
                    x2="0"
                    y2="7"
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="-7"
                    y1="0"
                    x2="7"
                    y2="0"
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="-4.5"
                    y1="-4.5"
                    x2="4.5"
                    y2="4.5"
                    stroke="#fbbf24"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />
                  <line
                    x1="4.5"
                    y1="-4.5"
                    x2="-4.5"
                    y2="4.5"
                    stroke="#fbbf24"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />
                </g>
                <g transform="translate(255,88)">
                  <line
                    x1="0"
                    y1="-5"
                    x2="0"
                    y2="5"
                    stroke="#f87171"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="-5"
                    y1="0"
                    x2="5"
                    y2="0"
                    stroke="#f87171"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </g>
                <g transform="translate(22,162)">
                  <line
                    x1="0"
                    y1="-4"
                    x2="0"
                    y2="4"
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="-4"
                    y1="0"
                    x2="4"
                    y2="0"
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Dot accents */}
                <circle cx="60" cy="76" r="2.5" fill="#dc2626" fillOpacity="0.5" />
                <circle cx="250" cy="150" r="2.2" fill="#fbbf24" fillOpacity="0.45" />
                <circle cx="18" cy="108" r="1.8" fill="#dc2626" fillOpacity="0.35" />
                <circle cx="265" cy="60" r="1.8" fill="#fbbf24" fillOpacity="0.4" />
                <circle cx="138" cy="196" r="2" fill="#3d3d3d" fillOpacity="0.7" />
                <circle cx="172" cy="92" r="1.5" fill="#fca5a5" fillOpacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
