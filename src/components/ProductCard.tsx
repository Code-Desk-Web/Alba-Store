import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Gift, Plus, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatEgp } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  index?: number;
  disableScrollAnimation?: boolean;
}

export function ProductCard({
  product,
  onOpenDetail,
  onQuickAdd,
  index = 0,
  disableScrollAnimation = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isCustomPerfume =
    product.category === 'Perfumes' && product.perfumeType === 'custom';
  const isReadyPerfume =
    product.category === 'Perfumes' && product.perfumeType === 'ready';
  const isGiftBox = product.category === 'Gift Boxes';

  const metadataLabel = isCustomPerfume
    ? 'Perfumes · Custom Blend · تركيب'
    : isReadyPerfume
      ? 'Perfumes · Ready-to-Wear · جاهزة'
      : `${product.category} · ${product.subcategory}`;

  const handlePrimaryAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCustomPerfume || isGiftBox) {
      onOpenDetail(product);
    } else {
      onQuickAdd(product);
    }
  };

  return (
    <motion.article
      layout={!disableScrollAnimation}
      initial={disableScrollAnimation ? false : { opacity: 0, y: 16 }}
      whileInView={disableScrollAnimation ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpenDetail(product)}
      className="group cursor-pointer flex flex-col bg-[#F2EFE9] border border-[#1C1917]/8 rounded-2xl overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-0.5"
    >
      {/* Image Canvas */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D8]">
        <ProductImage
          src={product.image}
          alt={product.title}
          title={product.title}
          imagePosition={product.imagePosition}
          imageScale={product.imageScale}
          hoverPosition={product.hoverPosition}
          isHovered={isHovered}
        />

        {/* Secondary Hover Reveal Layer */}
        <div
          className={`absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-[#1C1917]/70 via-[#1C1917]/15 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F5]/95 text-[#1C1917] text-[11px] font-medium tracking-wide">
              <Eye className="w-3 h-3 text-[#9A7836]" />
              <span>Quick View</span>
            </span>
          </div>

          <p className="text-xs text-[#FAF8F5]/95 line-clamp-2 leading-relaxed">
            {product.materialOrCraft}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-3 sm:p-3.5 xl:p-4 flex flex-col flex-1 justify-between gap-2.5 sm:gap-3">
        <div>
          <p className="text-[10px] xl:text-[11px] tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#6B6560] truncate">
            {metadataLabel}
          </p>
          <h3 className="mt-1 font-display text-[15px] sm:text-[17px] xl:text-[18px] font-medium text-[#1C1917] leading-snug line-clamp-2 group-hover:text-[#9A7836] transition-colors duration-200">
            {product.title}
          </h3>
        </div>

        <div className="pt-2.5 border-t border-[#1C1917]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="font-sans text-[13px] xl:text-sm font-medium text-[#1C1917] tabular-nums whitespace-nowrap">
            {isCustomPerfume ? (
              <span>
                <span className="text-[11px] font-normal text-[#6B6560] mr-1">From</span>
                {formatEgp(product.priceEgp)}
              </span>
            ) : (
              formatEgp(product.priceEgp)
            )}
          </div>

          <button
            type="button"
            onClick={handlePrimaryAction}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
              isCustomPerfume || isGiftBox
                ? 'bg-[#1C1917] text-[#FAF8F5] hover:bg-[#9A7836]'
                : 'border border-[#1C1917]/20 text-[#1C1917] bg-[#FAF8F5] hover:bg-[#1C1917] hover:text-[#FAF8F5] hover:border-[#1C1917]'
            }`}
          >
            {isCustomPerfume ? (
              <>
                <Sparkles className="w-3 h-3 text-[#C5A059]" />
                <span>Customize</span>
              </>
            ) : isGiftBox ? (
              <>
                <Gift className="w-3 h-3 text-[#C5A059]" />
                <span>Personalize</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
