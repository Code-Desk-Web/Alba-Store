export type ProductCategory = 'Accessories' | 'Perfumes' | 'Bags' | 'Gift Boxes';

export type AccessorySubcategory = 'Necklaces' | 'Rings' | 'Bracelets' | 'Earrings';
export type BagSubcategory = 'Tote Bags' | 'Crossbody' | 'Clutches' | 'Shoulder Bags';
export type PerfumeSubcategory = 'Ready-to-Wear' | 'Custom Blend';
export type GiftBoxSubcategory =
  | 'Perfume + Jewelry'
  | 'Bag + Scent'
  | 'Signature Coffrets';

export type ProductSubcategory =
  | AccessorySubcategory
  | BagSubcategory
  | PerfumeSubcategory
  | GiftBoxSubcategory;

export type MetalFinish = 'Champagne Gold' | 'Brushed Silver';
export type PerfumeSize = '50ml' | '100ml';
export type PerfumeConcentration = 'Eau de Parfum' | 'Extrait de Parfum';

export interface BagColorSwatch {
  name: string;
  hex: string;
}

export interface PerfumeScentNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  subcategory: ProductSubcategory;
  priceEgp: number;
  description: string;
  materialOrCraft: string;
  image: string;
  /** Optional CSS object-position for distinct macro framing */
  imagePosition?: string;
  /** Optional subtle resting zoom for macro framing */
  imageScale?: number;
  /** Secondary focal crop on hover */
  hoverPosition?: string;
  /** Accessories options */
  finishes?: MetalFinish[];
  sizes?: string[];
  /** Bags options */
  colors?: BagColorSwatch[];
  dimensions?: string;
  /** Perfumes options */
  perfumeType?: 'ready' | 'custom';
  scentNotes?: PerfumeScentNotes;
  inspiredProfiles?: string[];
  /** Gift Boxes options */
  bundleIncludes?: string[];
  isCustomAdded?: boolean;
}

export interface SelectedOptions {
  finish?: MetalFinish;
  size?: string;
  color?: string;
  perfumeSize?: PerfumeSize;
  concentration?: PerfumeConcentration;
  scentProfile?: string;
  giftRecipient?: string;
  giftMessage?: string;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  quantity: number;
  unitPriceEgp: number;
  selectedOptions: SelectedOptions;
  variantSummary: string;
}

export type PaymentMethod = 'cod' | 'instapay' | 'vodafone_cash';

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  governorate: string;
  address: string;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  items: CartItem[];
  subtotalEgp: number;
  shippingEgp: number;
  totalEgp: number;
  estimatedDelivery: string;
  createdAt: string;
}

export type AppRoute =
  | '/'
  | '/accessories'
  | '/perfumes'
  | '/bags'
  | '/gift-boxes';
