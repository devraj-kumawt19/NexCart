import React, {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, X } from 'lucide-react';
import { useShop, Product } from '../hooks/useShop';
import CartTotal from '../components/CartTotal';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import PriceDisplay from '../components/ui/PriceDisplay';
import QuantitySelector from '../components/ui/QuantitySelector';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Input from '../components/ui/Input';

// ---------------------------------------------------------------------------
// Coupon validation — TEMPORARY demo logic.
// TODO: Replace `validateCoupon` with a real API call to /api/coupon/validate
//       when the backend endpoint is implemented.
//       Expected signature: async (code: string) => { valid: boolean; discountPct: number }
// ---------------------------------------------------------------------------
interface CouponResult {
  valid: boolean;
  discountPct: number;   // percentage, 0–100
  message: string;
}

function validateCoupon(code: string): CouponResult {
  const normalized = code.trim().toUpperCase();
  if (normalized === 'SAVE10') {
    return { valid: true, discountPct: 10, message: 'Coupon "SAVE10" applied — 10% off!' };
  }
  if (normalized === 'FREESHIP') {
    return { valid: false, discountPct: 0, message: 'Free shipping coupons are not supported yet.' };
  }
  return { valid: false, discountPct: 0, message: 'Invalid coupon code. Please try again.' };
}
// ---------------------------------------------------------------------------

interface CartLineItem {
  _id: string;
  size: string;
  quantity: number;
}

export default function Cart() {
  const navigate = useNavigate();
  const { products, cartItems, currency, delivery_fee, updateQuantity, getCartAmount } = useShop();

  const [cartData, setCartData] = useState<CartLineItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Coupon local state
  const [couponInput, setCouponInput] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);   // absolute ₹ amount
  const [couponStatus, setCouponStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [couponMessage, setCouponMessage] = useState('');

  // aria-live announcement ref
  const liveRef = useRef<HTMLDivElement>(null);

  // Derive ordered cart line items from raw cartItems map
  useEffect(() => {
    if (products.length > 0) {
      const lines: CartLineItem[] = [];
      for (const itemId in cartItems) {
        for (const size in cartItems[itemId]) {
          if (cartItems[itemId][size] > 0) {
            lines.push({ _id: itemId, size, quantity: cartItems[itemId][size] });
          }
        }
      }
      setCartData(lines);
      setLoading(false);
    }
  }, [cartItems, products]);

  // Memoised subtotal so order summary updates without re-renders in siblings
  const subtotal = useMemo(() => getCartAmount(), [cartItems, products]);
  const grandTotal = useMemo(() => {
    const shipping = subtotal === 0 ? 0 : delivery_fee;
    return subtotal + shipping - couponDiscount;
  }, [subtotal, delivery_fee, couponDiscount]);

  // ---------------------------------------------------------------------------
  // Quantity change handler — announces total update to screen readers
  // ---------------------------------------------------------------------------
  const handleQuantityChange = useCallback(
    async (itemId: string, size: string, newQty: number) => {
      await updateQuantity(itemId, size, newQty);
      if (liveRef.current) {
        liveRef.current.textContent = `Quantity updated. New total: ${currency}${grandTotal.toFixed(2)}`;
      }
    },
    [updateQuantity, currency, grandTotal],
  );

  // ---------------------------------------------------------------------------
  // Remove handler — focuses next sibling item or empty state after deletion
  // ---------------------------------------------------------------------------
  const handleRemove = useCallback(
    async (itemId: string, size: string, productName: string) => {
      await updateQuantity(itemId, size, 0);
      if (liveRef.current) {
        liveRef.current.textContent = `${productName} removed from your cart.`;
      }
    },
    [updateQuantity],
  );

  // ---------------------------------------------------------------------------
  // Coupon application
  // ---------------------------------------------------------------------------
  const handleApplyCoupon = useCallback(() => {
    const result = validateCoupon(couponInput);
    setCouponStatus(result.valid ? 'valid' : 'invalid');
    setCouponMessage(result.message);
    if (result.valid) {
      const discountAmount = (subtotal * result.discountPct) / 100;
      setCouponDiscount(discountAmount);
    } else {
      setCouponDiscount(0);
    }
    if (liveRef.current) {
      liveRef.current.textContent = result.message;
    }
  }, [couponInput, subtotal]);

  // ---------------------------------------------------------------------------
  // Loading skeleton — preserves CLS = 0
  // ---------------------------------------------------------------------------
  if (loading) {
    return (
      <div className="py-10 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Skeleton variant="text" className="h-8 w-48" />
          <Skeleton variant="text" className="h-4 w-24" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 flex flex-col gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4 items-start border border-base-ink/10 p-4 rounded-md">
                <Skeleton variant="rect" className="h-20 w-20 shrink-0 rounded-sm" />
                <div className="flex flex-col gap-2 flex-1">
                  <Skeleton variant="text" className="h-4 w-3/4" />
                  <Skeleton variant="text" className="h-3 w-1/3" />
                  <Skeleton variant="text" className="h-6 w-1/4" />
                </div>
              </div>
            ))}
          </div>
          <div className="md:col-span-5">
            <Skeleton variant="rect" className="h-72 w-full rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Empty cart state
  // ---------------------------------------------------------------------------
  if (cartData.length === 0) {
    return (
      <div className="py-20">
        {/* aria-live region (hidden) */}
        <div ref={liveRef} role="status" aria-live="polite" className="sr-only" />
        <EmptyState
          title="Your Cart is Empty"
          description="Looks like you haven't added anything yet. Browse our collections and find something you love."
          actionLabel="Browse Products"
          onAction={() => navigate('/collection')}
        />
      </div>
    );
  }

  return (
    <main className="py-8 pb-28 md:pb-10 flex flex-col gap-8">
      {/* aria-live region — announces quantity/removal changes to screen readers */}
      <div ref={liveRef} role="status" aria-live="polite" className="sr-only" />

      {/* ── Page Header ───────────────────────────────────────────── */}
      <div className="flex items-center gap-3 border-b border-base-ink/10 pb-6">
        <h1 className="font-display text-3xl text-base-ink font-semibold uppercase tracking-wide">
          Shopping Cart
        </h1>
        <Badge variant="neutral">{cartData.length} {cartData.length === 1 ? 'Item' : 'Items'}</Badge>
      </div>

      {/* ── Split Grid ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">

        {/* ─ Left: Cart Item List ─────────────────────────────────── */}
        <section className="md:col-span-7 flex flex-col gap-4" aria-label="Cart Items">
          {cartData.map((lineItem) => {
            const productData = products.find((p: Product) => p._id === lineItem._id);
            if (!productData) return null;

            const itemSubtotal = productData.price * lineItem.quantity;

            return (
              <Card
                key={`${lineItem._id}-${lineItem.size}`}
                padding="sm"
                className="flex items-start gap-4 border border-base-ink/10"
              >
                {/* Thumbnail */}
                <Link
                  to={`/product/${lineItem._id}`}
                  aria-label={`Go to ${productData.name} product page`}
                  className="shrink-0 rounded-sm overflow-hidden border border-base-ink/5 focus-visible:ring-2 focus-visible:ring-focal-accent outline-none"
                >
                  <img
                    src={productData.image[0]}
                    alt={productData.name}
                    loading="lazy"
                    className="h-20 w-20 object-cover block"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col gap-2 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <p className="font-sans text-xs font-semibold uppercase tracking-wider text-base-ink leading-tight truncate">
                        {productData.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="neutral">{lineItem.size}</Badge>
                        <PriceDisplay price={productData.price} size="xs" />
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={() => handleRemove(lineItem._id, lineItem.size, productData.name)}
                      aria-label={`Remove ${productData.name} (size ${lineItem.size}) from cart`}
                      className="shrink-0 p-1.5 text-muted-ink hover:text-red-600 hover:bg-red-50 rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent"
                    >
                      <X className="h-3.5 w-3.5 stroke-[1.8]" />
                    </button>
                  </div>

                  {/* Quantity + item subtotal row */}
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <QuantitySelector
                      value={lineItem.quantity}
                      onChange={(val) => handleQuantityChange(lineItem._id, lineItem.size, val)}
                      min={1}
                      max={10}
                    />
                    <div className="flex items-center gap-1.5">
                      <span className="font-sans text-[10px] uppercase tracking-wider text-muted-ink">
                        Subtotal
                      </span>
                      <PriceDisplay price={itemSubtotal} size="sm" />
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}

          {/* Continue Shopping */}
          <div className="pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/collection')}
              className="text-muted-ink hover:text-base-ink"
            >
              ← Continue Shopping
            </Button>
          </div>
        </section>

        {/* ─ Right: Order Summary Sidebar ─────────────────────────── */}
        <aside
          className="md:col-span-5 md:sticky md:top-24 self-start"
          aria-label="Order summary and checkout"
        >
          <Card padding="md" className="flex flex-col gap-6 border border-base-ink/10">

            {/* Totals */}
            <CartTotal couponDiscount={couponDiscount} />

            {/* Divider */}
            <hr className="border-base-ink/10" />

            {/* ── Coupon Section ─────────────────────────────────── */}
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
                Coupon Code
              </span>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="e.g. SAVE10"
                  hasError={couponStatus === 'invalid'}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                  aria-label="Enter coupon code"
                  className="flex-1 text-xs"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleApplyCoupon}
                  disabled={!couponInput.trim()}
                  className="shrink-0"
                >
                  Apply
                </Button>
              </div>

              {/* Coupon feedback */}
              {couponStatus !== 'idle' && (
                <Badge
                  variant={couponStatus === 'valid' ? 'success' : 'error'}
                  role="status"
                  aria-live="polite"
                  className="self-start"
                >
                  {couponMessage}
                </Badge>
              )}
            </div>

            {/* ── Shipping Estimator ─────────────────────────────── */}
            <div className="flex items-start gap-2 text-muted-ink bg-surface-light/40 border border-base-ink/5 rounded-sm p-3">
              <Truck className="h-4 w-4 shrink-0 mt-0.5 stroke-[1.5] text-focal-accent" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
                  Estimated Delivery
                </span>
                <span className="font-sans text-xs text-muted-ink leading-relaxed">
                  3–5 business days. Free returns via pre-paid labels.
                </span>
              </div>
            </div>

            {/* ── Checkout CTA ───────────────────────────────────── */}
            <div className="flex flex-col gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/place-order')}
                className="w-full font-semibold"
                aria-label="Proceed to checkout"
              >
                Proceed to Checkout
              </Button>
            </div>
          </Card>
        </aside>
      </div>

      {/* ── Mobile Sticky Checkout Bar (hidden on md+) ────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 bg-base-alabaster border-t border-base-ink/15 px-4 py-3 shadow-lg flex items-center justify-between gap-4 md:hidden"
        aria-label="Mobile checkout bar"
      >
        <div className="flex flex-col">
          <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-muted-ink">
            Total
          </span>
          <PriceDisplay price={grandTotal} size="md" />
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/place-order')}
          className="font-semibold px-6 rounded-sm text-[10px] tracking-widest"
          aria-label="Go to checkout"
        >
          Checkout →
        </Button>
      </div>
    </main>
  );
}
