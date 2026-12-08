import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  BagColorSwatch,
  Product,
  ProductCategory,
  ProductSubcategory,
} from '../types';
import {
  STUDIO_IMAGES,
  STUDIO_PRESET_OPTIONS,
  formatEgp,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

interface StoreManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetCatalog: () => void;
}

const SUBCATEGORY_MAP: Record<ProductCategory, ProductSubcategory[]> = {
  Accessories: ['Necklaces', 'Rings', 'Bracelets', 'Earrings'],
  Perfumes: ['Ready-to-Wear', 'Custom Blend'],
  Bags: ['Tote Bags', 'Crossbody', 'Clutches', 'Shoulder Bags'],
  'Gift Boxes': ['Perfume + Jewelry', 'Bag + Scent', 'Signature Coffrets'],
};

const DEFAULT_BAG_SWATCHES: BagColorSwatch[] = [
  { name: 'Warm Sand', hex: '#CBB99F' },
  { name: 'Deep Espresso', hex: '#3B2B23' },
  { name: 'Charcoal Noir', hex: '#1C1917' },
];

export function StoreManagerModal({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onDeleteProduct,
  onResetCatalog,
}: StoreManagerModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Perfumes');
  const [subcategory, setSubcategory] =
    useState<ProductSubcategory>('Custom Blend');
  const [priceStr, setPriceStr] = useState('1950');
  const [description, setDescription] = useState(
    'Small-batch atelier creation crafted with warm tactile materials and refined proportions.'
  );
  const [materialOrCraft, setMaterialOrCraft] = useState(
    'Inspired Bespoke Compound · Hand-Poured in Amber Glass'
  );
  const [imageUrl, setImageUrl] = useState<string>(STUDIO_IMAGES.perfumeCustom);
  const [scentNotesStr, setScentNotesStr] = useState(
    'Bergamot, Damascus Rose, Golden Amber'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleCategoryChange = (nextCategory: ProductCategory) => {
    setCategory(nextCategory);
    const nextSub = SUBCATEGORY_MAP[nextCategory][0];
    setSubcategory(nextSub);

    if (nextCategory === 'Accessories') {
      setImageUrl(STUDIO_IMAGES.necklaceGold);
      setMaterialOrCraft('18k Gold Vermeil over 925 Sterling Silver');
      setPriceStr('2200');
    } else if (nextCategory === 'Bags') {
      setImageUrl(STUDIO_IMAGES.bagTote);
      setMaterialOrCraft('Full-Grain Italian Calfskin · Brushed Brass');
      setPriceStr('5800');
    } else if (nextCategory === 'Gift Boxes') {
      setImageUrl(STUDIO_IMAGES.giftboxMain);
      setMaterialOrCraft('Linen-Lined Rigid Box · Satin Ribbon & Wax-Sealed Card');
      setPriceStr('5200');
    } else {
      setImageUrl(
        nextSub === 'Custom Blend'
          ? STUDIO_IMAGES.perfumeCustom
          : STUDIO_IMAGES.perfumeReady
      );
      setMaterialOrCraft(
        nextSub === 'Custom Blend'
          ? 'Inspired Bespoke Compound · Hand-Poured in Amber Glass'
          : 'Ready-to-Wear House Formulation · 22% Parfum Oil'
      );
      setPriceStr(nextSub === 'Custom Blend' ? '1850' : '3500');
    }
  };

  const handleSubcategoryChange = (nextSub: ProductSubcategory) => {
    setSubcategory(nextSub);
    if (category === 'Perfumes') {
      setImageUrl(
        nextSub === 'Custom Blend'
          ? STUDIO_IMAGES.perfumeCustom
          : STUDIO_IMAGES.perfumeReady
      );
      setMaterialOrCraft(
        nextSub === 'Custom Blend'
          ? 'Inspired Bespoke Compound · Hand-Poured in Amber Glass'
          : 'Ready-to-Wear House Formulation · 22% Parfum Oil'
      );
    } else if (category === 'Bags') {
      setImageUrl(
        nextSub === 'Tote Bags'
          ? STUDIO_IMAGES.bagTote
          : nextSub === 'Shoulder Bags'
            ? STUDIO_IMAGES.bagShoulder
            : STUDIO_IMAGES.bagCrossbody
      );
    } else if (category === 'Accessories') {
      setImageUrl(
        nextSub === 'Necklaces'
          ? STUDIO_IMAGES.necklaceGold
          : nextSub === 'Earrings'
            ? STUDIO_IMAGES.earringsHoops
            : STUDIO_IMAGES.braceletCuff
      );
    } else if (category === 'Gift Boxes') {
      setImageUrl(
        nextSub === 'Bag + Scent'
          ? STUDIO_IMAGES.giftboxBagSet
          : STUDIO_IMAGES.giftboxMain
      );
    }
  };

  const parsedPrice = Math.max(100, Number(priceStr) || 0);

  const previewProduct: Product = useMemo(() => {
    const notesParts = scentNotesStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: 'preview-product',
      title: title.trim() || 'Untitled Atelier Piece',
      category,
      subcategory,
      priceEgp: parsedPrice,
      description:
        description.trim() ||
        'Curated Alba piece crafted with quiet architectural restraint.',
      materialOrCraft:
        materialOrCraft.trim() || 'Hand-finished in the Alba Studio',
      image: imageUrl.trim() || STUDIO_IMAGES.perfumeCustom,
      finishes:
        category === 'Accessories' ||
        (category === 'Gift Boxes' && subcategory === 'Perfume + Jewelry')
          ? ['Champagne Gold', 'Brushed Silver']
          : undefined,
      sizes:
        category === 'Accessories'
          ? subcategory === 'Rings'
            ? ['52', '54', '56']
            : ['Small', 'Medium', 'Large']
          : undefined,
      colors:
        category === 'Bags' ||
        (category === 'Gift Boxes' && subcategory === 'Bag + Scent')
          ? DEFAULT_BAG_SWATCHES
          : undefined,
      dimensions:
        category === 'Bags' ? '28cm W × 20cm H × 10cm D' : undefined,
      perfumeType:
        category === 'Perfumes'
          ? subcategory === 'Custom Blend'
            ? 'custom'
            : 'ready'
          : undefined,
      scentNotes:
        category === 'Perfumes'
          ? {
              top: notesParts[0] || 'Calabrian Bergamot',
              heart: notesParts[1] || 'Damascus Rose',
              base: notesParts[2] || 'Golden Amber & Musk',
            }
          : undefined,
      inspiredProfiles:
        category === 'Perfumes' && subcategory === 'Custom Blend'
          ? [
              title.trim() || 'Signature Bespoke Accord',
              'Smoked Oud & Damascus Rose',
              'Velvet Amber & White Musk',
            ]
          : undefined,
      bundleIncludes:
        category === 'Gift Boxes'
          ? [
              'Curated Alba Main Keepsake Pairings',
              'Linen-Lined Rigid Collector Box + Satin Ribbon',
              'Complimentary Personalized Gift Card',
            ]
          : undefined,
      isCustomAdded: true,
    };
  }, [
    title,
    category,
    subcategory,
    parsedPrice,
    description,
    materialOrCraft,
    imageUrl,
    scentNotesStr,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a product title before publishing.');
      return;
    }
    if (!Number.isFinite(Number(priceStr)) || Number(priceStr) <= 0) {
      setError('Please enter a valid price in EGP.');
      return;
    }

    const created: Product = {
      ...previewProduct,
      id: `alba-custom-${Date.now()}`,
      isCustomAdded: true,
    };

    onAddProduct(created);
    setTitle('');
    onClose();
  };

  const customAddedProducts = products.filter((p) => p.isCustomAdded);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Store Manager"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1917]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl bg-[#FAF8F5] border border-[#1C1917]/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-[#1C1917]/10 flex items-center justify-between bg-[#F2EFE9]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A7836] font-medium">
                  Catalog Administration
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1C1917]">
                  Alba Store Manager
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Store Manager"
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#FAF8F5] border border-[#1C1917]/12 text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body: Split Form & Live Preview */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 p-6 sm:p-8 space-y-5 border-b lg:border-b-0 lg:border-r border-[#1C1917]/10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="sm-title"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Product Name
                    </label>
                    <input
                      id="sm-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Atelier N° 28 — Amber & Silk Gift Set"
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sm-category"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Category
                    </label>
                    <select
                      id="sm-category"
                      value={category}
                      onChange={(e) =>
                        handleCategoryChange(e.target.value as ProductCategory)
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Accessories">Accessories</option>
                      <option value="Perfumes">Perfumes</option>
                      <option value="Bags">Bags</option>
                      <option value="Gift Boxes">Gift Boxes</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sm-subcategory"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      {category === 'Perfumes' ? 'Perfume Edition' : 'Subcategory'}
                    </label>
                    <select
                      id="sm-subcategory"
                      value={subcategory}
                      onChange={(e) =>
                        handleSubcategoryChange(e.target.value as ProductSubcategory)
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                    >
                      {SUBCATEGORY_MAP[category].map((sub) => (
                        <option key={sub} value={sub}>
                          {sub === 'Ready-to-Wear'
                            ? 'Ready-to-Wear (جاهزة)'
                            : sub === 'Custom Blend'
                              ? 'Custom Blend (تركيب)'
                              : sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sm-price"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Base Price (EGP)
                    </label>
                    <input
                      id="sm-price"
                      type="number"
                      min={50}
                      step={50}
                      value={priceStr}
                      onChange={(e) => setPriceStr(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sm-preset"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Studio Photography Preset
                    </label>
                    <select
                      id="sm-preset"
                      value={
                        STUDIO_PRESET_OPTIONS.some((o) => o.url === imageUrl)
                          ? imageUrl
                          : ''
                      }
                      onChange={(e) => {
                        if (e.target.value) setImageUrl(e.target.value);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="" disabled>
                        Select studio image...
                      </option>
                      {STUDIO_PRESET_OPTIONS.map((opt) => (
                        <option key={opt.url} value={opt.url}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sm-image-url"
                    className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                  >
                    Image URL (Studio Preset or Custom Link)
                  </label>
                  <input
                    id="sm-image-url"
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg text-xs bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] text-[#6B6560]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sm-craft"
                    className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                  >
                    Material / Craftsmanship Line
                  </label>
                  <input
                    id="sm-craft"
                    type="text"
                    value={materialOrCraft}
                    onChange={(e) => setMaterialOrCraft(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                {category === 'Perfumes' && (
                  <div>
                    <label
                      htmlFor="sm-notes"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Scent Pyramid (Top, Heart, Base — comma separated)
                    </label>
                    <input
                      id="sm-notes"
                      type="text"
                      value={scentNotesStr}
                      onChange={(e) => setScentNotesStr(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="sm-desc"
                    className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                  >
                    Editorial Description
                  </label>
                  <textarea
                    id="sm-desc"
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] resize-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs text-[#991B1B] bg-[#FEE2E2]/60 border border-[#991B1B]/20 px-3 py-2 rounded-lg"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onResetCatalog}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#6B6560] hover:text-[#1C1917] border border-[#1C1917]/15 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Default Catalog</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-sm font-medium hover:bg-[#2F2A27] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4 text-[#C5A059]" />
                    <span>Publish to Storefront</span>
                  </button>
                </div>

                {customAddedProducts.length > 0 && (
                  <div className="pt-5 border-t border-[#1C1917]/10 space-y-2.5">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6B6560]">
                      Owner-Published Items ({customAddedProducts.length})
                    </p>
                    <ul className="space-y-2">
                      {customAddedProducts.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F2EFE9] border border-[#1C1917]/8 text-xs"
                        >
                          <div className="min-w-0 pr-3">
                            <span className="font-medium text-[#1C1917] truncate block">
                              {item.title}
                            </span>
                            <span className="text-[#6B6560]">
                              {item.category} · {item.subcategory} ·{' '}
                              <span className="tabular-nums">
                                {formatEgp(item.priceEgp)}
                              </span>
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(item.id)}
                            aria-label={`Delete ${item.title}`}
                            className="p-1.5 text-[#6B6560] hover:text-[#991B1B] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </form>

              {/* Right Live Preview */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FAF8F5] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#9A7836] font-medium">
                      Live Storefront Preview
                    </p>
                    <span className="text-xs text-[#6B6560]">
                      Updates in real time
                    </span>
                  </div>

                  <div className="pointer-events-none select-none">
                    <ProductCard
                      product={previewProduct}
                      onOpenDetail={() => {}}
                      onQuickAdd={() => {}}
                      disableScrollAnimation
                    />
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-[#F2EFE9] border border-[#1C1917]/8 text-xs text-[#6B6560] leading-relaxed">
                  {category === 'Perfumes' && subcategory === 'Custom Blend' ? (
                    <p>
                      <strong className="text-[#1C1917] font-medium">
                        Custom Blend Mode (تركيب):
                      </strong>{' '}
                      Customers can configure 50ml or 100ml bottles and choose between Eau de
                      Parfum (20%) and Extrait de Parfum (35%) concentrations.
                    </p>
                  ) : category === 'Perfumes' ? (
                    <p>
                      <strong className="text-[#1C1917] font-medium">
                        Ready-to-Wear Mode (جاهزة):
                      </strong>{' '}
                      Offered in signature crystal flacons with 50ml and 100ml size options.
                    </p>
                  ) : category === 'Gift Boxes' ? (
                    <p>
                      <strong className="text-[#1C1917] font-medium">
                        Gift Box Personalization:
                      </strong>{' '}
                      Includes curated box contents checklist and complimentary custom gift card message fields.
                    </p>
                  ) : (
                    <p>
                      <strong className="text-[#1C1917] font-medium">
                        Variant Configuration:
                      </strong>{' '}
                      Automatically equips{' '}
                      {category === 'Accessories'
                        ? 'Champagne Gold & Brushed Silver finishes'
                        : 'luxury leather color swatches'}{' '}
                      in the detail modal.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
