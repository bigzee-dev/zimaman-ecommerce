import Link from 'next/link';
import { whiteBtn, sectionHeading } from '@/app/ui/custom-classes';
import { FaBoxOpen } from 'react-icons/fa';
import { ArrowRight, PackageSearch, Tags, Truck } from 'lucide-react';

const TICKER_ITEMS = [
  'Shop The Full Range',
  '500+ Products In Stock',
  'Fast Delivery In Maun',
  'Quality You Trust'
];

export default function ProductsBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-red-700">
      {/* Decorative rings — top right */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[0.3]" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/[0.3]" />
      <div className="pointer-events-none absolute right-2 top-2 h-14 w-14 rounded-full border border-white/[0.3]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center">
        {/* Floating badge — fast delivery */}
        <div className="pointer-events-none absolute left-[4%] top-8 hidden -rotate-6 flex-col items-center gap-2 md:flex">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <Truck className="h-6 w-6 text-white" />
          </span>
          <span className="font-content text-[10px] font-semibold uppercase tracking-wider text-white/70">
            Fast Delivery
          </span>
        </div>

        {/* Floating badge — full catalog */}
        <div className="pointer-events-none absolute right-[4%] top-4 hidden rotate-6 flex-col items-center gap-2 md:flex">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <PackageSearch className="h-6 w-6 text-white" />
          </span>
          <span className="font-content text-[10px] font-semibold uppercase tracking-wider text-white/70">
            500+ Products
          </span>
        </div>

        <div className="mx-auto mb-5 flex w-fit items-center border-b-2 border-white/80 pb-1">
          <FaBoxOpen className="mr-1.5 h-5 w-5 text-white/80" />
          <span className="font-heading text-sm font-semibold text-white/80">Full Catalog</span>
        </div>

        <h2 className={`${sectionHeading} text-4xl leading-[1.1] text-white md:text-5xl`}>
          Everything We Stock,
          <br />
          All In One Place
        </h2>

        <p className="mx-auto mt-5 max-w-2xl font-content text-base leading-relaxed text-white/80 md:text-base">
          From packaging to spices, browse our full range and find exactly what you need.
        </p>

        <div className="mt-9 flex justify-center">
          <Link
            href="/search"
            className={`${whiteBtn} group !min-w-[240px] gap-2 !py-4 !text-base`}
          >
            Checkout All Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
