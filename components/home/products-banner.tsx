import Link from 'next/link';
import { whiteBtn, sectionHeading, redBtn } from '@/app/ui/custom-classes';
import { FaBoxOpen } from 'react-icons/fa';
import { ArrowRight, PackageSearch, Truck } from 'lucide-react';

export default function ProductsBanner() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Decorative rings — top right */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[0.2]" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/[0.2]" />
      <div className="pointer-events-none absolute right-2 top-2 h-14 w-14 rounded-full border border-white/[0.2]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-1 pb-16 text-center">
        <div className="mx-auto mb-5 flex w-fit items-center border-b-2 border-white/80 pb-1">
          <FaBoxOpen className="mr-1.5 h-5 w-5 text-txtmid" />
          <span className="font-heading text-sm font-semibold text-txtmid">Full Catalog</span>
        </div>

        <h2 className={`${sectionHeading} text-4xl leading-[1.1] text-txtmain md:text-5xl`}>
          Everything We Stock,
          <br />
          All In One Place
        </h2>

        <p className="mx-auto mt-5 max-w-2xl font-content text-base leading-relaxed text-txtmid md:text-base">
          From packaging to spices, browse our full range and find exactly what you need.
        </p>

        <div className="mt-9 flex justify-center">
          <Link href="/search" className={`${redBtn} group !min-w-[240px] gap-2 !py-4 !text-base`}>
            Checkout All Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
