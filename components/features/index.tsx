// import type { LucideIcon } from 'lucide-react';

import { FaShippingFast } from 'react-icons/fa';
import { IoChatboxEllipses, IoShieldCheckmarkSharp } from 'react-icons/io5';

type Feature = {
  icon: typeof FaShippingFast | typeof IoShieldCheckmarkSharp | typeof IoChatboxEllipses;
  title: string;
  description: string;
};

export default function FeaturesSection() {
  const features: Feature[] = [
    {
      icon: FaShippingFast,
      title: 'Free Delivery in Maun',
      description: 'For all orders P200'
    },

    {
      icon: IoShieldCheckmarkSharp,
      title: '100% Secure Payments',
      description: 'Pay by card, bank transfer, mobile money or cash on delivery'
    },
    {
      icon: IoChatboxEllipses,
      title: '24/7 Service',
      description: 'We are always available'
    }
  ];

  return (
    <div className="w-full bg-transparent pb-14 pt-14 font-content">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 justify-center gap-x-8 gap-y-12 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center gap-y-4">
              <div className="mr-2 flex h-20 w-20 items-center justify-center rounded-full border border-border bg-lighter p-3 text-neutral-700 dark:border-gray-500/25 dark:text-red-600">
                <feature.icon size="3em" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <h3 className={`whitespace-nowrap font-sans text-lg font-semibold text-txtmain`}>
                  {feature.title}
                </h3>
                <p className="mt-1 font-content text-sm text-txtmuted">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
