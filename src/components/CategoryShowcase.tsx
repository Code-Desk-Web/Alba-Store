import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORY_SHOWCASE } from '../data/catalog';
import { AppRoute, Product } from '../types';

interface CategoryShowcaseProps {
  products: Product[];
  onNavigate: (route: AppRoute) => void;
}

export function CategoryShowcase({
  products,
  onNavigate,
}: CategoryShowcaseProps) {
  return (
    <section
      id="categories"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#1C1917]/10">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#9A7836] font-medium">
            Curated Departments
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#1C1917]"
          >
            Explore the Alba Collections
          </h2>
        </div>

        <p className="font-sans text-xs sm:text-sm text-[#6B6560] max-w-sm">
          Select a collection to browse full editions, custom bottle concentrations, and personalized gift sets.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {CATEGORY_SHOWCASE.map((item, idx) => {
          const itemCount = products.filter(
            (p) => p.category === item.category
          ).length;

          return (
            <motion.button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative text-left aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#EAE4D8] border border-[#1C1917]/10 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.subtitle}`}
                referrerPolicy="no-referrer"
                style={{ objectPosition: item.imagePosition ?? '50% 50%' }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
              />

              {/* Subtle Dark Gradient Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/30 to-transparent transition-opacity duration-300 group-hover:from-[#1C1917]/95"
              />

              {/* Bottom Editorial Typography */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-medium tabular-nums">
                  {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} · {item.subtitle}
                </span>

                <h3 className="mt-1.5 font-display text-3xl sm:text-[32px] font-medium text-[#FAF8F5] leading-tight">
                  {item.title}
                </h3>

                <div className="mt-4 pt-3 border-t border-[#FAF8F5]/20 flex items-center justify-between text-xs font-medium text-[#FAF8F5]/95">
                  <span className="tracking-wide">Explore Collection</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C5A059] transition-transform duration-300 group-hover:translate-x-1.5"
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
