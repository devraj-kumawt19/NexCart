import React from 'react';
import { useShop } from '../hooks/useShop';
import SectionHeader from './ui/SectionHeader';
import PriceDisplay from './ui/PriceDisplay';
import Badge from './ui/Badge';

interface CartTotalProps {
  couponDiscount?: number;
}

/**
 * CartTotal — drop-in replacement for CartTotal.jsx.
 * Also consumed by PlaceOrder.jsx (default export preserved).
 */
export default function CartTotal({ couponDiscount = 0 }: CartTotalProps) {
  const { currency, delivery_fee, getCartAmount } = useShop();
  const subtotal = getCartAmount();
  const shipping = subtotal === 0 ? 0 : delivery_fee;
  const discounted = Math.min(couponDiscount, subtotal);
  const total = subtotal + shipping - discounted;

  const rows: Array<{
    label: string;
    value: React.ReactNode;
    isTotal?: boolean;
  }> = [
    {
      label: 'Subtotal',
      value: (
        <span className="font-mono text-sm text-base-ink">
          {currency}{subtotal.toFixed(2)}
        </span>
      ),
    },
    {
      label: 'Shipping',
      value:
        shipping === 0 ? (
          <Badge variant="success">FREE</Badge>
        ) : (
          <span className="font-mono text-sm text-base-ink">
            {currency}{shipping.toFixed(2)}
          </span>
        ),
    },
    {
      label: 'Est. Tax',
      value: (
        <span className="font-sans text-xs text-muted-ink italic">
          Calculated at checkout
        </span>
      ),
    },
    ...(discounted > 0
      ? [
          {
            label: 'Coupon Discount',
            value: (
              <span className="font-mono text-sm text-green-600 font-semibold">
                -{currency}{discounted.toFixed(2)}
              </span>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-5 w-full" aria-label="Order Summary">
      <SectionHeader title="Order Summary" showDivider={false} />

      <div className="flex flex-col gap-3">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between text-xs">
            <span className="font-sans text-muted-ink uppercase tracking-wider">{label}</span>
            {value}
          </div>
        ))}

        {/* Grand Total — visually dominant */}
        <div className="flex items-center justify-between pt-4 mt-1 border-t border-base-ink/10">
          <span className="font-sans text-sm font-bold uppercase tracking-wider text-base-ink">
            Total
          </span>
          <PriceDisplay price={total} size="lg" />
        </div>
      </div>
    </div>
  );
}
