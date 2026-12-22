import { sectionHeading, topTextStyle } from '@/app/ui/custom-classes';
import { GridTileImage } from 'components/grid/tile';
import { getCollectionProducts } from 'lib/shopify';
import type { Product } from 'lib/shopify/types';
import Link from 'next/link';
import { IconType } from 'react-icons';

interface FourItemGridProps {
  heading?: string;
  toptext?: string;
  icon: IconType;
}

function FourItemGridItem({
  item,
  size,
  priority
}: {
  item: Product;
  size: 'full' | 'half';
  priority?: boolean;
}) {
  return (
    <div
      className={size === 'full' ? 'md:col-span-4 md:row-span-2' : 'md:col-span-1 md:row-span-1'}
    >
      <Link
        className="relative block aspect-square h-full w-full"
        href={`/product/${item.handle}`}
        prefetch={true}
      >
        <GridTileImage
          src={item.featuredImage.url}
          fill
          sizes={
            size === 'full' ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'
          }
          priority={priority}
          alt={item.title}
          label={{
            position: size === 'full' ? 'center' : 'bottom',
            title: item.title as string,
            amount: item.priceRange.maxVariantPrice.amount,
            currencyCode: item.priceRange.maxVariantPrice.currencyCode
          }}
        />
      </Link>
    </div>
  );
}

export async function FourItemGrid({ heading, toptext, icon: Icon }: FourItemGridProps) {
  // Collections that start with `hidden-*` are hidden from the search page.
  const homepageItems = await getCollectionProducts({
    collection: 'hidden-homepage-specials'
  });

  if (!homepageItems[0] || !homepageItems[1] || !homepageItems[2] || !homepageItems[3]) return null;

  const [firstProduct, secondProduct, thirdProduct, fourthProduct] = homepageItems;

  return (
    <div className="w-full py-12 pb-14">
      <div className="mx-auto max-w-7xl px-2">
        <div className="mb-4 flex items-center">
          <div className="flex items-center border-b-2 border-red-800 pb-2 dark:border-[#facc15]/60">
            <Icon className="mr-2 h-8 w-8 text-red-800 dark:text-[#facc15]/60" />
            <span className={` ${topTextStyle} text-red-800 dark:text-[#facc15]/60`}>
              {toptext}
            </span>
          </div>
        </div>
        <h2 className={` ${sectionHeading} `}>{heading}</h2>
        <section className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-4 md:grid-rows-1 lg:max-h-[calc(100vh-200px)]">
          <FourItemGridItem size="half" item={firstProduct} priority={true} />
          <FourItemGridItem size="half" item={secondProduct} priority={true} />
          <FourItemGridItem size="half" item={thirdProduct} />
          <FourItemGridItem size="half" item={fourthProduct} />
          {/* <FourItemGridItem size="half" item={firstProduct} priority={true} />
          <FourItemGridItem size="half" item={secondProduct} priority={true} />
          <FourItemGridItem size="half" item={thirdProduct} />
          <FourItemGridItem size="half" item={thirdProduct} /> */}
        </section>
      </div>
    </div>
  );
}
