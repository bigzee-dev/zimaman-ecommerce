import { lora, notoSans } from '@/app/fonts';
import Image from 'next/image';
import Link from 'next/link';
import { FaCheckCircle } from 'react-icons/fa';
import { redBtn, transparentBtn } from '@/app/ui/custom-classes';

const features = ['Proudly serving Maun and businesses across Botswana'];

const stats = [
  { value: '10+', label: 'Years in Business' },
  { value: '500+', label: 'Products Available' },
  { value: '2013', label: 'Est. in Maun' },
  { value: '15%', label: 'Savings' }
];

export default function AboutUsCTA() {
  return (
    <section className="relative w-full">
      {/* <div className="absolute inset-0 z-0 bg-black/65" /> */}
      <div className="relative z-10 px-4 py-12 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              {/* Heading */}
              <h2
                className={`text-ink-900 mb-5 font-heading text-3xl font-bold leading-[1] md:text-4xl`}
              >
                Selling Quality <br />
                <span className="bg-gradient-to-r from-blue-500 via-red-600 to-yellow-500 bg-clip-text pr-2 font-semibold italic text-transparent">
                  Since 2013
                </span>
              </h2>
            </div>

            <div className="mb-4 lg:col-span-4 lg:mb-0 lg:text-right">
              <div className="flex items-baseline justify-end gap-2 text-red-600">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="font-display text-2xl leading-none">
                    ★
                  </span>
                ))}
              </div>
              <p className="font-display tracking-editorial mt-3 flex justify-end text-3xl font-medium text-neutral-400">
                <span className="font-mono">4.9</span>
                <span className="text-ink-500"> / 5</span>
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-xl border border-neutral-500">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* ── Left — Content ── */}
              <div className="relative order-2 flex flex-col justify-center overflow-hidden bg-neutral-800 p-8 py-10 md:px-12 lg:order-1">
                <div className="relative z-10">
                  {/* Description */}
                  <p className="mb-8 font-content text-base leading-relaxed text-neutral-300">
                    For over a decade, Zima Packaging has been Maun&apos;s trusted source for
                    quality Packaging products and Food Service supplies. We believe every customer
                    deserves reliable products and honest pricing.
                  </p>

                  {/* Feature list */}
                  <ul className="mb-8 space-y-3">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className={`${notoSans.className} flex items-center gap-2 text-sm text-neutral-400`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center bg-red-700/15">
                          <FaCheckCircle className="h-5 w-5 text-red-500" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTAs */}
                  <div className="flex flex-wrap gap-3">
                    {/* <Link href="/contact" className={`${redBtn}`}>
                      About Us
                    </Link> */}
                    <Link href="/contact" className={`${transparentBtn}`}>
                      Our Products
                    </Link>
                  </div>
                </div>
              </div>

              {/* ── Right — Image ── */}
              <div className="relative order-1 flex min-h-[320px] items-center justify-center bg-black/20 lg:order-2 lg:min-h-0">
                <Image
                  src="/14136.jpg"
                  alt="Zima Packaging — quality products since 2013"
                  fill
                  className="z-0 object-cover"
                />
                {/* Gradient overlays for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent lg:from-black/20" />
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-6 py-6">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-neutral-400 bg-neutral-700/60 px-5 py-5 text-center backdrop-blur-md first:pl-0 last:pr-0"
                    >
                      <p className={`font-heading text-5xl font-semibold text-neutral-200`}>
                        {stat.value}
                      </p>
                      <p className="mt-1 font-content text-[10px] uppercase tracking-[0.15em] text-neutral-100">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                {/* Floating brand stamp */}
                {/* <div className="absolute bottom-6 right-6 border border-neutral-700/60 bg-black/70 p-5 backdrop-blur-sm">
                  <p className="font-content text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                    Established
                  </p>
                  <p className={`${lora.className} mt-1 text-4xl font-semibold text-red-600`}>
                    2013
                  </p>
                  <div className="mt-2 h-px bg-gradient-to-r from-blue-700 via-red-600 to-yellow-500" />
                  <p className="mt-2 font-content text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                    Maun, Botswana
                  </p>
                </div> */}
              </div>
            </div>

            {/* Brand accent bar */}
            <div className="h-[3px] bg-gradient-to-r from-blue-800 via-red-600 to-yellow-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
