import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Gift, Sparkles } from 'lucide-react';
import {
  AppRoute,
  Product,
  ProductCategory,
  ProductSubcategory,
} from '../types';
import { CATEGORY_SHOWCASE } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface CategoryPageProps {
  route: Exclude<AppRoute, '/'>;
  category: ProductCategory;
  products: Product[];
  initialSubFilter?: 'All' | ProductSubcategory;
  onBackHome: () => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const SUBFILTERS: Record<
  ProductCategory,
  Array<{ label: string; value: 'All' | ProductSubcategory }>
> = {
  Accessories: [
    { label: 'All Accessories', value: 'All' },
    { label: 'Necklaces', value: 'Necklaces' },
    { label: 'Rings', value: 'Rings' },
    { label: 'Bracelets', value: 'Bracelets' },
    { label: 'Earrings', value: 'Earrings' },
  ],
  Perfumes: [
    { label: 'All Perfumes', value: 'All' },
    { label: 'Ready-to-Wear (جاهزة)', value: 'Ready-to-Wear' },
    { label: 'Custom Blend (تركيب)', value: 'Custom Blend' },
  ],
  Bags: [
    { label: 'All Bags', value: 'All' },
    { label: 'Tote Bags', value: 'Tote Bags' },
    { label: 'Shoulder Bags', value: 'Shoulder Bags' },
    { label: 'Crossbody', value: 'Crossbody' },
    { label: 'Clutches', value: 'Clutches' },
  ],
  'Gift Boxes': [
    { label: 'All Gift Boxes', value: 'All' },
    { label: 'Perfume + Jewelry', value: 'Perfume + Jewelry' },
    { label: 'Bag + Scent', value: 'Bag + Scent' },
    { label: 'Signature Coffrets', value: 'Signature Coffrets' },
  ],
};

export function CategoryPage({
  route,
  category,
  products,
  initialSubFilter = 'All',
  onBackHome,
  onOpenDetail,
  onQuickAdd,
}: CategoryPageProps) {
  const [subFilter, setSubFilter] = useState<'All' | ProductSubcategory>(
    initialSubFilter
  );

  useEffect(() => {
    setSubFilter(initialSubFilter);
  }, [route, initialSubFilter]);

  const categoryMeta =
    CATEGORY_SHOWCASE.find((c) => c.category === category) ??
    CATEGORY_SHOWCASE[0];

  const categoryProducts = useMemo(() => {
    return products.filter((p) => {
      if (p.category !== category) return false;
      if (subFilter !== 'All' && p.subcategory !== subFilter) return false;
      return true;
    });
  }, [products, category, subFilter]);

  return (
    <motion.div
      key={route}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[75vh] bg-[#FAF8F5]"
    >
      {/* Top Category Header Band */}
      <div className="border-b border-[#1C1917]/10 bg-[#F2EFE9]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-[#1C1917] bg-[#FAF8F5] border border-[#1C1917]/15 hover:border-[#C5A059] hover:bg-[#F2EFE9] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#9A7836]" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#9A7836] font-medium">
                Alba Maison · {categoryMeta.subtitle}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#1C1917] leading-tight"
              >
                {categoryMeta.title}
              </h1>
              <p className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#6B6560]">
                {categoryMeta.description}
              </p>
            </div>

            <div className="font-sans text-xs text-[#6B6560] tabular-nums shrink-0">
              Showing {categoryProducts.length}{' '}
              {categoryProducts.length === 1 ? 'edition' : 'editions'}
            </div>
          </div>

          {/* Special Filter / Subcategory Bar */}
          <div className="mt-8 pt-6 border-t border-[#1C1917]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={`${category} filter`}
              className="flex flex-wrap items-center gap-2"
            >
              {SUBFILTERS[category].map((option) => {
                const isActive = subFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSubFilter(option.value)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                        : 'bg-[#FAF8F5] text-[#1C1917] border-[#1C1917]/12 hover:border-[#C5A059]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {category === 'Perfumes' && (
              <div className="inline-flex items-center gap-2 text-xs text-[#6B6560]">
                <Sparkles className="w-3.5 h-3.5 text-[#9A7836] shrink-0" />
                <span>
                  Custom Blends available in <strong className="font-medium text-[#1C1917]">50ml / 100ml</strong> · EDP & Extrait
                </span>
              </div>
            )}

            {category === 'Gift Boxes' && (
              <div className="inline-flex items-center gap-2 text-xs text-[#6B6560]">
                <Gift className="w-3.5 h-3.5 text-[#9A7836] shrink-0" />
                <span>
                  Includes complimentary <strong className="font-medium text-[#1C1917]">custom wax-sealed gift message</strong>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        {categoryProducts.length === 0 ? (
          <div className="py-16 px-6 rounded-2xl bg-[#F2EFE9] border border-[#1C1917]/8 text-center">
            <p className="font-display text-2xl text-[#1C1917]">
              No pieces match this filter
            </p>
            <button
              type="button"
              onClick={() => setSubFilter('All')}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-xs font-medium cursor-pointer"
            >
              Show All {category}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 xl:gap-5">
            {categoryProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onOpenDetail={onOpenDetail}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
