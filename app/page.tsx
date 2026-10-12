import LinksBar from '@/components/layout/linksbar';
import PromoBanner from '@/components/home/promo-banner';
import { ThreeItemGrid } from 'components/grid/three-items';
import CategoryCarousel from 'components/categories';
import FeaturesSection from 'components/features';
import { FourItemGrid } from 'components/grid/four-items';
import AboutUsCTA from '@/components/layout/aboutus-cta';
import FindUs from '@/components/home/findus';
import { EightItemGrid } from 'components/grid/eight-items';
import HowToOrder from '@/components/home/how-to-order';
import Contact from '@/components/home/contactlinks';
import ProductsBanner from '@/components/home/products-banner';
import { Carousel } from 'components/carousel';
import Footer from 'components/layout/footer';
import { getCollections } from 'lib/shopify';
import { FaTags } from 'react-icons/fa';

export const metadata = {
  description: 'High-performance ecommerce store built with Next.js, Vercel, and Shopify.',
  openGraph: {
    type: 'website'
  }
};

export default async function HomePage() {
  const collections = await getCollections();

  return (
    <>
      <div className="relative z-10">
        <LinksBar />
      </div>
      <PromoBanner />
      <div className="relative hidden w-full py-12 dark:block">
        <div
          className="pattern-bg default-fade pointer-events-none"
          style={{
            opacity: 0.5,
            transition: 'opacity 0.5s ease-in-out'
          }}
        ></div>
        <div
          className="pattern-bg pointer-events-none"
          style={{
            WebkitMask: `radial-gradient(circle at 50% 50%,  rgb(15 23 42) 0%, transparent 35%)`,
            mask: `radial-gradient(circle at 50% 50%,  rgb(15 23 42) 0%, transparent 35%)`,
            opacity: 0
          }}
        ></div>

        <ThreeItemGrid />
      </div>
      <div className="relative w-full py-12 dark:hidden">
        <div
          className="pattern-bg default-fade pointer-events-none"
          style={{
            opacity: 1,
            transition: 'opacity 0.5s ease-in-out'
          }}
        ></div>
        <div
          className="pattern-bg pointer-events-none"
          style={{
            WebkitMask: `radial-gradient(circle at 50% 50%,  rgb(15 23 42) 0%, transparent 35%)`,
            mask: `radial-gradient(circle at 50% 50%,  rgb(15 23 42) 0%, transparent 35%)`,
            opacity: 0
          }}
        ></div>

        <ThreeItemGrid />
      </div>
      <FeaturesSection />
      <CategoryCarousel collections={collections} />
      <FourItemGrid heading="This Months Specials" toptext="Specials" icon={FaTags} />
      <FourItemGrid heading="This Months Specials" toptext="Specials" icon={FaTags} />
      <AboutUsCTA />
      <EightItemGrid />
      <EightItemGrid />
      <HowToOrder />
      <FindUs />
      <Contact />
      <ProductsBanner />
      <Carousel />
      <Footer />
    </>
  );
}
