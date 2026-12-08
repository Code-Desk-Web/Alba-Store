import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ShoppingBag } from 'lucide-react';
import {
  AppRoute,
  CartItem,
  Product,
  ProductSubcategory,
  SelectedOptions,
} from './types';
import {
  INITIAL_PRODUCTS,
  calculateProductPrice,
  categoryToRoute,
  formatEgp,
  routeToCategory,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { CategoryPage } from './components/CategoryPage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { StoreManagerModal } from './components/StoreManagerModal';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';

const STORAGE_PRODUCTS_KEY = 'alba_catalog_products_v3';
const LEGACY_PRODUCTS_KEYS = ['alba_catalog_products_v2', 'alba_catalog_products_v1'];
const STORAGE_CART_KEY = 'alba_cart_items_v1';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/accessories',
  '/perfumes',
  '/bags',
  '/gift-boxes',
];

function parseRouteFromLocation(): AppRoute {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(path as AppRoute) ? (path as AppRoute) : '/';
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PRODUCTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      for (const legacyKey of LEGACY_PRODUCTS_KEYS) {
        const legacy = localStorage.getItem(legacyKey);
        if (legacy) {
          const parsedLegacy = JSON.parse(legacy);
          if (Array.isArray(parsedLegacy)) {
            const customOnes = parsedLegacy.filter((p: Product) => p.isCustomAdded);
            return [...customOnes, ...INITIAL_PRODUCTS];
          }
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [activeRoute, setActiveRoute] = useState<AppRoute>(() =>
    parseRouteFromLocation()
  );
  const [perfumeInitialFilter, setPerfumeInitialFilter] = useState<
    'All' | ProductSubcategory
  >('All');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (
    route: AppRoute,
    subFilter: 'All' | ProductSubcategory = 'All'
  ) => {
    if (route === '/perfumes') {
      setPerfumeInitialFilter(subFilter);
    } else {
      setPerfumeInitialFilter('All');
    }

    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCategories = () => {
    if (activeRoute !== '/') {
      navigateTo('/');
      setTimeout(() => {
        document
          .getElementById('categories')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
      return;
    }
    document
      .getElementById('categories')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddToCart = (
    product: Product,
    options: SelectedOptions,
    quantity: number,
    unitPriceEgp: number,
    variantSummary: string
  ) => {
    const cartItemId = `${product.id}::${variantSummary}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          product,
          quantity,
          unitPriceEgp,
          selectedOptions: options,
          variantSummary,
        },
      ];
    });

    setToastMessage(`${product.title} added to bag`);
  };

  const handleQuickAdd = (product: Product) => {
    let options: SelectedOptions = {};
    let variantSummary: string = product.subcategory;

    if (product.category === 'Accessories') {
      const finish = product.finishes?.[0] ?? 'Champagne Gold';
      const size = product.sizes?.[0];
      options = { finish, size };
      variantSummary = [finish, size].filter(Boolean).join(' · ');
    } else if (product.category === 'Bags') {
      const color = product.colors?.[0]?.name ?? 'Warm Sand';
      options = { color };
      variantSummary = color;
    } else if (product.category === 'Perfumes') {
      options = { perfumeSize: '50ml' };
      variantSummary = '50ml · Ready-to-Wear';
    }

    const price = calculateProductPrice(
      product,
      options.perfumeSize,
      options.concentration
    );
    handleAddToCart(product, options, 1, price, variantSummary);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handlePublishProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    const targetRoute = categoryToRoute(newProduct.category);
    navigateTo(targetRoute);
    setToastMessage(`${newProduct.title} published to ${newProduct.category}`);
  };

  const handleDeleteCustomProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleResetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    setToastMessage('Catalog restored to curated defaults');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const activeCategoryForPage = routeToCategory(activeRoute);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={(route) => navigateTo(route)}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeRoute === '/' || !activeCategoryForPage ? (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Hero
                onExploreClick={scrollToCategories}
                onPerfumesClick={() => navigateTo('/perfumes', 'Custom Blend')}
              />

              <CategoryShowcase
                products={products}
                onNavigate={(route) => navigateTo(route)}
              />

              <CustomerReviewsSection />
            </motion.div>
          ) : (
            <CategoryPage
              key={activeRoute}
              route={activeRoute}
              category={activeCategoryForPage}
              products={products}
              initialSubFilter={
                activeRoute === '/perfumes' ? perfumeInitialFilter : 'All'
              }
              onBackHome={() => navigateTo('/')}
              onOpenDetail={(p) => setSelectedProduct(p)}
              onQuickAdd={handleQuickAdd}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Restrained Luxury Footer */}
      <footer className="border-t border-[#1C1917]/10 bg-[#FAF8F5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="font-display text-2xl tracking-[0.16em] uppercase text-[#1C1917] cursor-pointer"
            >
              Alba
            </button>
            <p className="mt-2 text-xs text-[#6B6560]">
              Zamalek Showroom · Nationwide Courier Delivery · Cash on Delivery, InstaPay & Vodafone Cash
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#6B6560]">
            <button
              type="button"
              onClick={() => navigateTo('/accessories')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Accessories
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/perfumes')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Perfumes
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/bags')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Bags
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/gift-boxes')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Gift Boxes
            </button>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Store Manager
            </button>
            <span className="text-[#1C1917]/40" aria-hidden="true">
              |
            </span>
            <span className="tabular-nums">
              Free Shipping Over {formatEgp(3500)}
            </span>
          </div>
        </div>
      </footer>

      {/* Product Detail & Configurator Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Shopping Cart & Egyptian Checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      {/* Store Manager Admin Modal */}
      <StoreManagerModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onAddProduct={handlePublishProduct}
        onDeleteProduct={handleDeleteCustomProduct}
        onResetCatalog={handleResetCatalog}
      />

      {/* Subtle Quick-Add Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-4 rounded-xl bg-[#1C1917] text-[#FAF8F5] px-4 py-3 shadow-xl border border-[#C5A059]/30"
          >
            <div className="flex items-center gap-2 text-xs">
              <Check className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#C5A059] hover:text-[#FAF8F5] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>View Bag</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
