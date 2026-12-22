import {
  Archive,
  Box,
  Coffee,
  CupSoda,
  Gift,
  LayoutGrid,
  Leaf,
  Milk,
  Package,
  Pizza,
  Recycle,
  Sandwich,
  Scroll,
  ShoppingBag,
  Soup,
  SprayCan,
  Tag,
  Utensils,
  type LucideIcon
} from 'lucide-react';

// Collections come from Shopify and can change at any time, so icons are
// matched by keyword against the handle/title. Order matters: first match wins.
const ICON_RULES: { keywords: string[]; icon: LucideIcon }[] = [
  { keywords: ['all'], icon: LayoutGrid },
  { keywords: ['coffee', 'hot cup', 'hot-cup'], icon: Coffee },
  { keywords: ['cup', 'lid', 'straw', 'drink', 'beverage'], icon: CupSoda },
  { keywords: ['bottle', 'jar', 'liquid'], icon: Milk },
  { keywords: ['bag', 'pouch', 'sack'], icon: ShoppingBag },
  { keywords: ['pizza'], icon: Pizza },
  { keywords: ['sandwich', 'wedge', 'bakery', 'bread'], icon: Sandwich },
  { keywords: ['soup', 'bowl', 'deli'], icon: Soup },
  { keywords: ['cutlery', 'utensil', 'fork', 'spoon', 'knife', 'plate', 'food'], icon: Utensils },
  { keywords: ['container', 'tub', 'takeaway', 'take-away', 'clamshell'], icon: Archive },
  { keywords: ['box', 'carton'], icon: Box },
  { keywords: ['wrap', 'film', 'foil', 'tape', 'roll', 'paper'], icon: Scroll },
  { keywords: ['label', 'sticker', 'tag'], icon: Tag },
  { keywords: ['gift', 'ribbon'], icon: Gift },
  { keywords: ['eco', 'compostable', 'biodegradable', 'kraft'], icon: Leaf },
  { keywords: ['recycl'], icon: Recycle },
  { keywords: ['clean', 'hygiene', 'sanit', 'chemical'], icon: SprayCan }
];

export function getCategoryIcon(handle: string, title: string): LucideIcon {
  const haystack = `${handle} ${title}`.toLowerCase();
  if (!handle) return LayoutGrid; // the synthetic "All" collection has an empty handle

  return (
    ICON_RULES.find(({ keywords }) =>
      keywords.some((keyword) =>
        keyword === 'all' ? /\ball\b/.test(haystack) : haystack.includes(keyword)
      )
    )?.icon ?? Package
  );
}

export function CategoryIcon({
  handle,
  title,
  className
}: {
  handle: string;
  title: string;
  className?: string;
}) {
  const Icon = getCategoryIcon(handle, title);
  return <Icon aria-hidden="true" className={className} />;
}
