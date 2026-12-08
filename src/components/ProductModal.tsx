import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Droplets, Gift, Minus, Plus, X } from 'lucide-react';
import {
  MetalFinish,
  PerfumeConcentration,
  PerfumeSize,
  Product,
  SelectedOptions,
} from '../types';
import { calculateProductPrice, formatEgp } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    options: SelectedOptions,
    quantity: number,
    unitPriceEgp: number,
    variantSummary: string
  ) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [finish, setFinish] = useState<MetalFinish>('Champagne Gold');
  const [size, setSize] = useState<string>('');
  const [color, setColor] = useState<string>('');
  const [perfumeSize, setPerfumeSize] = useState<PerfumeSize>('50ml');
  const [concentration, setConcentration] =
    useState<PerfumeConcentration>('Eau de Parfum');
  const [scentProfile, setScentProfile] = useState<string>('');
  const [giftRecipient, setGiftRecipient] = useState<string>('');
  const [giftMessage, setGiftMessage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setFinish(product.finishes?.[0] ?? 'Champagne Gold');
    setSize(product.sizes?.[0] ?? '');
    setColor(product.colors?.[0]?.name ?? '');
    setPerfumeSize('50ml');
    setConcentration('Eau de Parfum');
    setScentProfile(product.inspiredProfiles?.[0] ?? '');
    setGiftRecipient('');
    setGiftMessage('');
    setQuantity(1);
    setJustAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return <AnimatePresence />;
  }

  const isCustomPerfume =
    product.category === 'Perfumes' && product.perfumeType === 'custom';
  const isReadyPerfume =
    product.category === 'Perfumes' && product.perfumeType === 'ready';
  const isGiftBox = product.category === 'Gift Boxes';

  const unitPrice = calculateProductPrice(
    product,
    product.category === 'Perfumes' ? perfumeSize : undefined,
    isCustomPerfume ? concentration : undefined
  );

  const buildVariantSummary = (): string => {
    const parts: string[] = [];
    if (product.category === 'Accessories') {
      if (finish) parts.push(finish);
      if (size) parts.push(size);
    } else if (product.category === 'Bags') {
      if (color) parts.push(color);
    } else if (product.category === 'Perfumes') {
      parts.push(perfumeSize);
      if (isCustomPerfume) {
        parts.push(concentration);
        if (scentProfile) parts.push(scentProfile);
      } else {
        parts.push('Ready-to-Wear');
      }
    } else if (isGiftBox) {
      if (product.finishes && product.finishes.length > 0 && finish) {
        parts.push(finish);
      }
      if (product.sizes && product.sizes.length > 0 && size) {
        parts.push(`Size ${size}`);
      }
      if (product.colors && product.colors.length > 0 && color) {
        parts.push(color);
      }
      if (giftRecipient.trim()) {
        parts.push(`For ${giftRecipient.trim()}`);
      }
      if (giftMessage.trim()) {
        parts.push(`Card: “${giftMessage.trim()}”`);
      } else {
        parts.push('Signature Gift Packaging');
      }
    }
    return parts.join(' · ') || product.subcategory;
  };

  const handleAdd = () => {
    const selectedOptions: SelectedOptions = {};
    if (product.category === 'Accessories') {
      selectedOptions.finish = finish;
      if (size) selectedOptions.size = size;
    } else if (product.category === 'Bags') {
      selectedOptions.color = color;
    } else if (product.category === 'Perfumes') {
      selectedOptions.perfumeSize = perfumeSize;
      if (isCustomPerfume) {
        selectedOptions.concentration = concentration;
        if (scentProfile) selectedOptions.scentProfile = scentProfile;
      }
    } else if (isGiftBox) {
      if (product.finishes?.length) selectedOptions.finish = finish;
      if (product.sizes?.length && size) selectedOptions.size = size;
      if (product.colors?.length && color) selectedOptions.color = color;
      if (giftRecipient.trim()) selectedOptions.giftRecipient = giftRecipient.trim();
      if (giftMessage.trim()) selectedOptions.giftMessage = giftMessage.trim();
    }

    onAddToCart(product, selectedOptions, quantity, unitPrice, buildVariantSummary());
    setJustAdded(true);
    setTimeout(() => {
      onClose();
    }, 550);
  };

  const metadataLabel = isCustomPerfume
    ? 'Perfumes · Custom Blend · برفيومز تركيب'
    : isReadyPerfume
      ? 'Perfumes · Ready-to-Wear · برفيومز جاهزة'
      : `${product.category} · ${product.subcategory}`;

  return (
    <AnimatePresence>
      {product && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={product.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1917]/55 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl bg-[#FAF8F5] border border-[#1C1917]/15 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg flex items-center justify-center bg-[#FAF8F5]/90 border border-[#1C1917]/12 text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column: Visual & Craft / Notes / Bundle Contents */}
            <div className="md:col-span-6 bg-[#F2EFE9] flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D8]">
                <ProductImage
                  src={product.image}
                  alt={product.title}
                  title={product.title}
                  imagePosition={product.imagePosition}
                  imageScale={product.imageScale}
                />
              </div>

              <div className="p-6 space-y-3 border-t border-[#1C1917]/8">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7836] font-medium">
                  {isGiftBox ? 'Curated Box Contents' : 'Craft & Composition'}
                </p>
                <p className="text-xs text-[#6B6560] leading-relaxed">
                  {product.materialOrCraft}
                </p>
                {product.dimensions && (
                  <p className="text-xs text-[#1C1917] tabular-nums">
                    Dimensions: {product.dimensions}
                  </p>
                )}
                {product.scentNotes && (
                  <div className="pt-2 space-y-1.5 text-xs border-t border-[#1C1917]/8">
                    <p className="text-[#1C1917]">
                      <span className="text-[#6B6560]">Top:</span> {product.scentNotes.top}
                    </p>
                    <p className="text-[#1C1917]">
                      <span className="text-[#6B6560]">Heart:</span> {product.scentNotes.heart}
                    </p>
                    <p className="text-[#1C1917]">
                      <span className="text-[#6B6560]">Base:</span> {product.scentNotes.base}
                    </p>
                  </div>
                )}
                {product.bundleIncludes && product.bundleIncludes.length > 0 && (
                  <ul className="pt-2 space-y-1.5 text-xs border-t border-[#1C1917]/8">
                    {product.bundleIncludes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[#1C1917]">
                        <Check className="w-3.5 h-3.5 text-[#9A7836] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#6B6560]">
                    {metadataLabel}
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#1C1917] leading-tight pr-8">
                    {product.title}
                  </h2>
                  <p className="mt-3 font-sans text-xl font-medium text-[#1C1917] tabular-nums">
                    {formatEgp(unitPrice)}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B6560]">
                    {product.description}
                  </p>
                </div>

                {/* Finishes & Sizes (for Accessories & Jewelry Gift Boxes) */}
                {(product.finishes?.length || product.sizes?.length) && (
                  <div className="space-y-5 pt-4 border-t border-[#1C1917]/10">
                    {product.finishes && product.finishes.length > 0 && (
                      <div>
                        <label className="block text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-2.5">
                          Metal Finish — <span className="text-[#1C1917]">{finish}</span>
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {product.finishes.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFinish(opt)}
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                finish === opt
                                  ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                                  : 'border-[#1C1917]/18 bg-[#FAF8F5] text-[#1C1917] hover:border-[#C5A059]'
                              }`}
                            >
                              <span
                                className="w-3 h-3 rounded-full border border-black/15"
                                style={{
                                  backgroundColor:
                                    opt === 'Champagne Gold' ? '#C5A059' : '#D4D4D8',
                                }}
                              />
                              <span>{opt}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.sizes && product.sizes.length > 0 && (
                      <div>
                        <label className="block text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-2.5">
                          Size / Length
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {product.sizes.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setSize(s)}
                              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                                size === s
                                  ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                                  : 'border-[#1C1917]/18 text-[#1C1917] hover:border-[#C5A059]'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Leather Tone Swatches (for Bags & Bag Gift Boxes) */}
                {product.colors && product.colors.length > 0 && (
                  <div className="pt-4 border-t border-[#1C1917]/10">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-3">
                      Leather Tone — <span className="text-[#1C1917]">{color}</span>
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      {product.colors.map((swatch) => {
                        const active = color === swatch.name;
                        return (
                          <button
                            key={swatch.name}
                            type="button"
                            onClick={() => setColor(swatch.name)}
                            aria-label={`Select leather tone ${swatch.name}`}
                            className={`group flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                              active
                                ? 'border-[#1C1917] bg-[#F2EFE9] text-[#1C1917] font-medium'
                                : 'border-[#1C1917]/15 text-[#6B6560] hover:border-[#C5A059]'
                            }`}
                          >
                            <span
                              className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <span className="whitespace-nowrap">{swatch.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Perfumes Options (Ready & Custom) */}
                {product.category === 'Perfumes' && (
                  <div className="space-y-5 pt-4 border-t border-[#1C1917]/10">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-2.5">
                        Bottle Size
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['50ml', '100ml'] as PerfumeSize[]).map((vol) => (
                          <button
                            key={vol}
                            type="button"
                            onClick={() => setPerfumeSize(vol)}
                            className={`px-4 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer tabular-nums flex items-center justify-between ${
                              perfumeSize === vol
                                ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                                : 'border-[#1C1917]/18 text-[#1C1917] hover:border-[#C5A059]'
                            }`}
                          >
                            <span>{vol} Flacon</span>
                            <span className="opacity-80">
                              {formatEgp(
                                calculateProductPrice(
                                  product,
                                  vol,
                                  isCustomPerfume ? concentration : undefined
                                )
                              )}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {isCustomPerfume && (
                      <>
                        <div>
                          <label className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-2.5">
                            <span>Concentration Level</span>
                            <span className="inline-flex items-center gap-1 text-[#9A7836] normal-case tracking-normal">
                              <Droplets className="w-3 h-3" />
                              {concentration === 'Extrait de Parfum'
                                ? '35% Oil · 12h+ Longevity'
                                : '20% Oil · 8h Longevity'}
                            </span>
                          </label>
                          <div className="grid grid-cols-2 gap-2.5">
                            {(
                              [
                                'Eau de Parfum',
                                'Extrait de Parfum',
                              ] as PerfumeConcentration[]
                            ).map((level) => (
                              <button
                                key={level}
                                type="button"
                                onClick={() => setConcentration(level)}
                                className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-left ${
                                  concentration === level
                                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                                    : 'border-[#1C1917]/18 text-[#1C1917] hover:border-[#C5A059]'
                                }`}
                              >
                                <div className="whitespace-nowrap">{level}</div>
                                <div
                                  className={`text-[11px] mt-0.5 ${
                                    concentration === level
                                      ? 'text-[#C5A059]'
                                      : 'text-[#6B6560]'
                                  }`}
                                >
                                  {level === 'Extrait de Parfum'
                                    ? 'High-Intensity Pure Oil'
                                    : 'Balanced Daily Sillage'}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {product.inspiredProfiles && product.inspiredProfiles.length > 0 && (
                          <div>
                            <label className="block text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-2.5">
                              Inspired Accord Profile
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {product.inspiredProfiles.map((profile) => (
                                <button
                                  key={profile}
                                  type="button"
                                  onClick={() => setScentProfile(profile)}
                                  className={`px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    scentProfile === profile
                                      ? 'border-[#C5A059] bg-[#F2EFE9] text-[#1C1917] font-medium'
                                      : 'border-[#1C1917]/15 text-[#6B6560] hover:border-[#C5A059]'
                                  }`}
                                >
                                  {profile}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}

                {/* Gift Boxes Custom Gift Card Message */}
                {isGiftBox && (
                  <div className="space-y-3.5 pt-4 border-t border-[#1C1917]/10">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9A7836] font-medium">
                      <Gift className="w-3.5 h-3.5" />
                      <span>Custom Gift Card Message (Complimentary)</span>
                    </div>

                    <div>
                      <label
                        htmlFor="gift-recipient"
                        className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6560] mb-1"
                      >
                        Recipient Name (Optional)
                      </label>
                      <input
                        id="gift-recipient"
                        type="text"
                        value={giftRecipient}
                        onChange={(e) => setGiftRecipient(e.target.value)}
                        placeholder="e.g. Salma"
                        className="w-full px-3 py-2 rounded-lg text-xs bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gift-message"
                        className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6560] mb-1"
                      >
                        Handwritten Card Note
                      </label>
                      <textarea
                        id="gift-message"
                        rows={2}
                        maxLength={180}
                        value={giftMessage}
                        onChange={(e) => setGiftMessage(e.target.value)}
                        placeholder="Wishing you light, warmth, and timeless moments..."
                        className="w-full px-3 py-2 rounded-lg text-xs bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity & Add to Bag Footer */}
              <div className="mt-8 pt-5 border-t border-[#1C1917]/10 flex items-center gap-3">
                <div className="inline-flex items-center rounded-lg border border-[#1C1917]/20 bg-[#FAF8F5] overflow-hidden">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-medium tabular-nums text-[#1C1917]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 flex items-center justify-center text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 px-6 rounded-lg bg-[#1C1917] text-[#FAF8F5] hover:bg-[#2F2A27] text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 text-[#C5A059]" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>
                      Add to Cart · <span className="tabular-nums">{formatEgp(unitPrice * quantity)}</span>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
