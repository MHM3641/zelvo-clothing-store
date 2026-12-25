import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from '../data/catalog';
import { useBag } from '../context/BagContext';
import type { NavigateFn } from '../types/navigation';
import { StudioImage } from './StudioImage';

interface BagDrawerProps {
  onNavigate: NavigateFn;
}

export function BagDrawer({ onNavigate }: BagDrawerProps) {
  const {
    items,
    isOpen,
    subtotal,
    lastOrder,
    closeBag,
    updateQty,
    removeItem,
    completeCheckout,
    clearLastOrder,
  } = useBag();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmation'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setStep('bag');
    } else if (lastOrder && items.length === 0) {
      setStep('confirmation');
    }
  }, [isOpen, lastOrder, items.length]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeBag();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, closeBag]);

  if (!isOpen) return null;

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingCost = items.length === 0 || qualifiesForFreeShipping ? 0 : 14;
  const shippingPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !address.trim()) return;
    completeCheckout({
      customerName: customerName.trim(),
      email: email.trim(),
      address: `${address.trim()}${postalCode.trim() ? `, ${postalCode.trim()}` : ''}`,
    });
    setStep('confirmation');
    setCustomerName('');
    setEmail('');
    setAddress('');
    setPostalCode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-primary/45 animate-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBag();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest h-full flex flex-col border-l border-light-outline-variant animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Return to bag"
                className="w-8 h-8 inline-flex items-center justify-center rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {step === 'bag'
                ? 'Your Bag'
                : step === 'checkout'
                  ? 'Express Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeBag}
            aria-label="Close bag"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Threshold Strip */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-gutter-lg py-3 bg-light-surface-container-low border-b border-light-outline-variant">
            <p className="font-label text-label-sm uppercase text-light-on-surface-variant mb-2">
              {qualifiesForFreeShipping
                ? 'Complimentary express shipping unlocked'
                : `Add ${formatCurrency(remainingForFreeShipping)} for complimentary express shipping`}
            </p>
            <div className="h-1 w-full bg-light-outline-variant/60 overflow-hidden rounded-sm">
              <div
                className="h-full bg-light-secondary transition-transform duration-surface-enter origin-left"
                style={{ transform: `scaleX(${shippingPercent / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        {step === 'bag' && (
          <>
            <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              {items.length === 0 ? (
                <div className="flex flex-col items-start gap-gutter-md py-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Your bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeBag();
                      onNavigate({ page: 'shop', category: 'all' });
                    }}
                    className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={`${item.name}-${item.size}`}
                    className="flex gap-gutter-md border-b border-light-outline-variant pb-gutter-md"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        closeBag();
                        onNavigate({ page: 'product', slug: item.slug });
                      }}
                      className="w-20 h-24 rounded-sm overflow-hidden bg-light-surface-container shrink-0"
                    >
                      <StudioImage
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            closeBag();
                            onNavigate({ page: 'product', slug: item.slug });
                          }}
                          className="text-left font-title text-title-md text-light-on-surface hover:text-light-secondary transition-colors duration-state-change"
                        >
                          {item.name}
                        </button>
                        <p className="font-label text-label-sm uppercase text-light-on-surface-variant mt-0.5">
                          Size: {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                          <button
                            type="button"
                            onClick={() => updateQty(idx, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(idx, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                            {formatCurrency(item.price * item.qty)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            className="font-label text-label-sm uppercase text-light-secondary hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    Express Shipping
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-label text-label-lg uppercase text-light-on-surface-variant">
                    Subtotal
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary uppercase hover:bg-light-primary-container transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="font-label text-label-lg">
                  Proceed to Checkout
                </span>
              </button>
            </div>
          </>
        )}

        {step === 'checkout' && (
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Complete your delivery details to confirm your studio order.
              </p>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-name"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-email"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@domain.com"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-address"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Shipping Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="142 Mercer Street, Apt 4B, New York"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-postal"
                  className="font-label text-label-md uppercase text-light-on-surface"
                >
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10012"
                  className="px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Order Summary ({items.reduce((s, i) => s + i.qty, 0)} pieces)
                </span>
                {items.map((item) => (
                  <div
                    key={`${item.name}-${item.size}`}
                    className="flex items-center justify-between gap-2 text-body-md text-light-on-surface"
                  >
                    <span className="truncate">
                      {item.qty}× {item.name} ({item.size})
                    </span>
                    <span className="font-mono text-mono-md tabular-nums shrink-0">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg uppercase text-light-on-surface">
                  Total
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {formatCurrency(subtotal + shippingCost)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary uppercase hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">
                  Confirm Order — {formatCurrency(subtotal + shippingCost)}
                </span>
              </button>
            </div>
          </form>
        )}

        {step === 'confirmation' && lastOrder && (
          <div className="flex-1 flex flex-col justify-between p-gutter-lg overflow-y-auto">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-10 h-10 rounded-sm bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-gutter-md">
                <span className="font-label text-label-sm uppercase text-light-secondary">
                  Order #{lastOrder.orderNumber} Confirmed — Preparing Shipment
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Thank you, {lastOrder.customerName}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  A dispatch confirmation has been prepared for {lastOrder.email}. Estimated delivery within 2–3 business days.
                </p>
              </div>

              <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-gutter-md">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Shipping To
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  {lastOrder.address}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Items Ordered ({lastOrder.placedAt})
                </span>
                {lastOrder.items.map((item) => (
                  <div
                    key={`${item.name}-${item.size}`}
                    className="flex items-center justify-between gap-2 font-body text-body-md text-light-on-surface"
                  >
                    <span className="truncate">
                      {item.qty}× {item.name} ({item.size})
                    </span>
                    <span className="font-mono text-mono-md tabular-nums shrink-0">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 mt-1 border-t border-light-outline-variant">
                  <span className="font-label text-label-lg uppercase text-light-on-surface">
                    Total Paid
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {formatCurrency(lastOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                clearLastOrder();
                setStep('bag');
                closeBag();
                onNavigate({ page: 'shop', category: 'all' });
              }}
              className="mt-gutter-lg w-full py-3 rounded-sm bg-light-primary text-light-on-primary uppercase hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Continue Shopping</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
