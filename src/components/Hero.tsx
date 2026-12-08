import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/catalog';

interface HeroProps {
  onExploreClick: () => void;
  onPerfumesClick: () => void;
}

export function Hero({ onExploreClick, onPerfumesClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#1C1917]/8 bg-[#FAF8F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6"
          >
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#9A7836] font-medium mb-5">
                Cairo Atelier · Objects of Permanence
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[1.06] font-medium text-[#1C1917] tracking-[-0.015em] max-w-xl"
              >
                Alba — Curated Elegance for Every Detail
              </h1>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#6B6560] max-w-lg">
                Quietly sculpted 18k vermeil accessories, architectural Italian calfskin bags,
                and house-poured fragrances—offered in both ready-to-wear crystal editions and
                bespoke custom blends.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#2F2A27] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C5A059] transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </button>

                <button
                  type="button"
                  onClick={onPerfumesClick}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-medium text-[#1C1917] border border-[#1C1917]/20 hover:border-[#C5A059] hover:bg-[#F2EFE9] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <span>Bespoke Scent Bar</span>
                </button>
              </div>
            </div>

            {/* Subtle Editorial Footnote Row */}
            <div className="mt-12 pt-6 border-t border-[#1C1917]/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-sans text-base sm:text-lg font-semibold text-[#1C1917] tabular-nums">
                  3,500 EGP
                </p>
                <p className="text-xs text-[#6B6560] mt-0.5">Free Insured Delivery</p>
              </div>
              <div>
                <p className="font-sans text-base sm:text-lg font-semibold text-[#1C1917]">
                  27 Governorates
                </p>
                <p className="text-xs text-[#6B6560] mt-0.5">Nationwide Dispatch</p>
              </div>
              <div>
                <p className="font-sans text-base sm:text-lg font-semibold text-[#1C1917]">
                  EDP & Extrait
                </p>
                <p className="text-xs text-[#6B6560] mt-0.5">Custom Blend Lab</p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Media Triptych */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch min-h-[380px] lg:min-h-[520px]"
          >
            {/* Primary Vertical Showcase */}
            <div className="col-span-7 relative overflow-hidden rounded-2xl bg-[#F2EFE9] group">
              <img
                src={STUDIO_IMAGES.bagTote}
                alt="Alba Paloma structured sand leather tote on travertine"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/20 to-transparent">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/90">
                  Leather Goods
                </p>
                <p className="font-display text-lg text-[#FAF8F5]">Paloma Architectural Tote</p>
              </div>
            </div>

            {/* Secondary Stacked Pillars */}
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 relative overflow-hidden rounded-2xl bg-[#F2EFE9] group">
                <img
                  src={STUDIO_IMAGES.perfumeReady}
                  alt="Alba Eau de Lumiere crystal perfume bottle"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/15 to-transparent">
                  <p className="font-display text-base text-[#FAF8F5]">Eau de Lumière</p>
                </div>
              </div>

              <div className="flex-1 relative overflow-hidden rounded-2xl bg-[#F2EFE9] group">
                <img
                  src={STUDIO_IMAGES.necklaceGold}
                  alt="Alba 18k champagne gold pendant necklace on travertine"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/15 to-transparent">
                  <p className="font-display text-base text-[#FAF8F5]">Lumière Pendant</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
