import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CartItem, OrderConfirmation, PaymentMethod } from '../types';
import {
  EGYPTIAN_GOVERNORATES,
  FREE_SHIPPING_THRESHOLD_EGP,
  formatEgp,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmation';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState(EGYPTIAN_GOVERNORATES[0].name);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [paymentReference, setPaymentReference] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmation') {
      setStep('cart');
      setConfirmation(null);
    }
  }, [isOpen, items.length, step]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPriceEgp * item.quantity,
    0
  );

  const selectedGov =
    EGYPTIAN_GOVERNORATES.find((g) => g.name === governorate) ??
    EGYPTIAN_GOVERNORATES[0];

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_EGP - subtotal
  );
  const shippingProgress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD_EGP);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_EGP;
  const shippingFee = items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : selectedGov.shippingEgp;
  const total = subtotal + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^01[0125][0-9]{8}$/.test(cleanPhone)) {
      setFormError('Please enter a valid 11-digit Egyptian mobile number (e.g. 01012345678).');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setFormError('Please provide your street, district, and building details.');
      return;
    }
    if (
      (paymentMethod === 'instapay' || paymentMethod === 'vodafone_cash') &&
      !paymentReference.trim()
    ) {
      setFormError(
        paymentMethod === 'instapay'
          ? 'Please enter your InstaPay IPA handle or transfer reference.'
          : 'Please enter the Vodafone Cash sender number or reference.'
      );
      return;
    }

    const orderNum = `ALB-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderConfirmation = {
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: cleanPhone,
      governorate,
      address: address.trim(),
      paymentMethod,
      paymentReference: paymentReference.trim() || undefined,
      items: [...items],
      subtotalEgp: subtotal,
      shippingEgp: shippingFee,
      totalEgp: total,
      estimatedDelivery: selectedGov.eta,
      createdAt: new Date().toLocaleDateString('en-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    setConfirmation(receipt);
    onClearCart();
    setStep('confirmation');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmation') {
      setStep('cart');
      setConfirmation(null);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag and Checkout"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-[#1C1917]/50 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#1C1917]/12 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#1C1917]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Back to shopping bag"
                    className="p-1.5 -ml-1.5 text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-display text-2xl font-medium text-[#1C1917]">
                  {step === 'cart'
                    ? 'Your Shopping Bag'
                    : step === 'checkout'
                      ? 'Checkout & Delivery'
                      : 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close drawer"
                className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            {step !== 'confirmation' && (
              <div className="px-6 py-3.5 bg-[#F2EFE9] border-b border-[#1C1917]/8">
                <div className="flex items-center justify-between text-xs text-[#1C1917] mb-2">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#9A7836]" />
                    {qualifiesFreeShipping ? (
                      <span>Complimentary Insured Shipping Unlocked</span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="tabular-nums font-semibold">
                          {formatEgp(remainingForFreeShipping)}
                        </strong>{' '}
                        more for Free Shipping
                      </span>
                    )}
                  </span>
                  <span className="tabular-nums text-[#6B6560]">
                    {Math.round(shippingProgress * 100)}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#1C1917]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C5A059] origin-left transition-transform duration-300 ease-out"
                    style={{ transform: `scaleX(${shippingProgress})` }}
                  />
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center py-12">
                      <div className="w-12 h-12 rounded-full bg-[#F2EFE9] border border-[#1C1917]/10 flex items-center justify-center mb-4">
                        <ShoppingBag className="w-5 h-5 text-[#9A7836]" strokeWidth={1.5} />
                      </div>
                      <p className="font-display text-2xl text-[#1C1917]">
                        Your bag is currently empty
                      </p>
                      <p className="mt-2 text-sm text-[#6B6560] max-w-xs">
                        Explore our sculpted accessories, calfskin bags, and bespoke Cairo-blended fragrances.
                      </p>
                      <button
                        type="button"
                        onClick={handleCloseDrawer}
                        className="mt-6 px-6 py-2.5 bg-[#1C1917] text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#2F2A27] transition-colors cursor-pointer"
                      >
                        Browse Collection
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#1C1917]/10">
                      {items.map((item) => (
                        <li key={item.cartItemId} className="py-5 first:pt-0 flex gap-4">
                          <div className="w-20 h-20 rounded-xl bg-[#F2EFE9] shrink-0 overflow-hidden border border-[#1C1917]/8">
                            <ProductImage
                              src={item.product.image}
                              alt={item.product.title}
                              title={item.product.title}
                              imagePosition={item.product.imagePosition}
                              imageScale={item.product.imageScale}
                            />
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-display text-base font-medium text-[#1C1917] leading-snug">
                                  {item.product.title}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(item.cartItemId)}
                                  aria-label={`Remove ${item.product.title}`}
                                  className="text-[#6B6560] hover:text-[#1C1917] p-1 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="mt-0.5 text-xs text-[#6B6560]">
                                {item.variantSummary}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-lg border border-[#1C1917]/15 bg-[#FAF8F5] overflow-hidden">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                                  className="w-7 h-7 flex items-center justify-center text-[#1C1917] hover:bg-[#F2EFE9] cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-7 text-center text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                                  className="w-7 h-7 flex items-center justify-center text-[#1C1917] hover:bg-[#F2EFE9] cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="text-sm font-medium text-[#1C1917] tabular-nums">
                                {formatEgp(item.unitPriceEgp * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="alba-checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nourhan El-Masry"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] text-[#1C1917]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Mobile Number (Egypt)
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01012345678"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] text-[#1C1917] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-gov"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Governorate
                    </label>
                    <select
                      id="checkout-gov"
                      value={governorate}
                      onChange={(e) => setGovernorate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] text-[#1C1917]"
                    >
                      {EGYPTIAN_GOVERNORATES.map((gov) => (
                        <option key={gov.name} value={gov.name}>
                          {gov.name} ({gov.eta})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-1.5"
                    >
                      Street Address & Landmark
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Brazil Street, Zamalek, Apt 6"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059] text-[#1C1917] resize-none"
                    />
                  </div>

                  <div className="pt-2 border-t border-[#1C1917]/10">
                    <span className="block text-xs uppercase tracking-[0.12em] text-[#6B6560] mb-3">
                      Payment Method
                    </span>

                    <div className="space-y-2.5">
                      {/* Cash on Delivery */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`w-full p-3.5 rounded-xl text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                          paymentMethod === 'cod'
                            ? 'border-[#1C1917] bg-[#F2EFE9]'
                            : 'border-[#1C1917]/15 hover:border-[#C5A059]'
                        }`}
                      >
                        <Truck className="w-4 h-4 text-[#9A7836] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-sm font-medium text-[#1C1917]">
                            Cash on Delivery · الدفع عند الاستلام
                          </div>
                          <div className="text-xs text-[#6B6560] mt-0.5">
                            Pay in cash upon courier arrival across all governorates.
                          </div>
                        </div>
                      </button>

                      {/* InstaPay */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('instapay')}
                        className={`w-full p-3.5 rounded-xl text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                          paymentMethod === 'instapay'
                            ? 'border-[#1C1917] bg-[#F2EFE9]'
                            : 'border-[#1C1917]/15 hover:border-[#C5A059]'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 text-[#9A7836] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-sm font-medium text-[#1C1917]">
                            InstaPay Egypt
                          </div>
                          <div className="text-xs text-[#6B6560] mt-0.5">
                            Transfer to IPA handle: <span className="font-medium text-[#1C1917]">alba.atelier@instapay</span>
                          </div>
                        </div>
                      </button>

                      {/* Vodafone Cash */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('vodafone_cash')}
                        className={`w-full p-3.5 rounded-xl text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                          paymentMethod === 'vodafone_cash'
                            ? 'border-[#1C1917] bg-[#F2EFE9]'
                            : 'border-[#1C1917]/15 hover:border-[#C5A059]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4 text-[#9A7836] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-sm font-medium text-[#1C1917]">
                            Vodafone Cash
                          </div>
                          <div className="text-xs text-[#6B6560] mt-0.5">
                            Wallet transfer to <span className="font-medium text-[#1C1917] tabular-nums">010 9240 8810</span>
                          </div>
                        </div>
                      </button>
                    </div>

                    {(paymentMethod === 'instapay' ||
                      paymentMethod === 'vodafone_cash') && (
                      <div className="mt-3">
                        <label
                          htmlFor="payment-ref"
                          className="block text-xs text-[#6B6560] mb-1.5"
                        >
                          {paymentMethod === 'instapay'
                            ? 'Your InstaPay Handle or Reference ID'
                            : 'Sender Wallet Number or Transaction Ref'}
                        </label>
                        <input
                          id="payment-ref"
                          type="text"
                          value={paymentReference}
                          onChange={(e) => setPaymentReference(e.target.value)}
                          placeholder={
                            paymentMethod === 'instapay'
                              ? 'nourhan@instapay / Ref #8492'
                              : '010xxxxxxxx / Ref #5521'
                          }
                          className="w-full px-3.5 py-2 text-sm bg-[#FAF8F5] border border-[#1C1917]/20 focus:outline-none focus:border-[#C5A059]"
                        />
                      </div>
                    )}
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs text-[#991B1B] bg-[#FEE2E2]/60 border border-[#991B1B]/20 px-3 py-2"
                    >
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {step === 'confirmation' && confirmation && (
                <div className="space-y-6 py-2">
                  <div className="p-5 rounded-xl bg-[#F2EFE9] border border-[#C5A059]/40">
                    <div className="flex items-center gap-2.5 text-[#1C1917]">
                      <CheckCircle2 className="w-5 h-5 text-[#9A7836]" />
                      <span className="text-xs uppercase tracking-[0.14em] font-medium text-[#9A7836]">
                        Order {confirmation.orderNumber} Confirmed
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-[#1C1917]">
                      Thank you, {confirmation.customerName}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#6B6560] leading-relaxed">
                      Preparing shipment to {confirmation.governorate} ({confirmation.estimatedDelivery}).
                    </p>
                  </div>

                  <div className="space-y-3 text-xs border-b border-[#1C1917]/10 pb-4">
                    <div className="flex justify-between">
                      <span className="text-[#6B6560]">Recipient</span>
                      <span className="text-[#1C1917] font-medium tabular-nums">
                        {confirmation.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B6560] shrink-0">Delivery Address</span>
                      <span className="text-[#1C1917] text-right">
                        {confirmation.address}, {confirmation.governorate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B6560]">Payment</span>
                      <span className="text-[#1C1917] font-medium">
                        {confirmation.paymentMethod === 'cod'
                          ? 'Cash on Delivery (الدفع عند الاستلام)'
                          : confirmation.paymentMethod === 'instapay'
                            ? 'InstaPay Egypt'
                            : 'Vodafone Cash'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6B6560]">
                      Order Summary
                    </p>
                    {confirmation.items.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="flex items-center justify-between text-xs text-[#1C1917]"
                      >
                        <span>
                          {item.quantity}× {item.product.title}{' '}
                          <span className="text-[#6B6560]">({item.variantSummary})</span>
                        </span>
                        <span className="tabular-nums font-medium">
                          {formatEgp(item.unitPriceEgp * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#1C1917]/10 space-y-1.5 text-sm">
                    <div className="flex justify-between text-xs text-[#6B6560]">
                      <span>Shipping</span>
                      <span className="tabular-nums">
                        {confirmation.shippingEgp === 0
                          ? 'Complimentary'
                          : formatEgp(confirmation.shippingEgp)}
                      </span>
                    </div>
                    <div className="flex justify-between font-medium text-[#1C1917]">
                      <span>Total</span>
                      <span className="tabular-nums">{formatEgp(confirmation.totalEgp)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="w-full py-3.5 bg-[#1C1917] text-[#FAF8F5] text-sm font-medium hover:bg-[#2F2A27] transition-colors cursor-pointer"
                  >
                    Continue Exploring Alba
                  </button>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {step !== 'confirmation' && items.length > 0 && (
              <div className="p-6 border-t border-[#1C1917]/10 bg-[#FAF8F5] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-xs text-[#6B6560]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#1C1917]">{formatEgp(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#6B6560]">
                    <span>
                      Delivery ({step === 'checkout' ? governorate : 'Estimated'})
                    </span>
                    <span className="tabular-nums text-[#1C1917]">
                      {qualifiesFreeShipping ? 'Free' : formatEgp(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#1C1917]/8 font-medium text-[#1C1917]">
                    <span>Total</span>
                    <span className="tabular-nums text-base">{formatEgp(total)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#2F2A27] transition-colors cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="alba-checkout-form"
                    className="w-full py-3.5 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-sm font-medium tracking-wide hover:bg-[#2F2A27] transition-colors cursor-pointer"
                  >
                    Confirm Order · <span className="tabular-nums">{formatEgp(total)}</span>
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
