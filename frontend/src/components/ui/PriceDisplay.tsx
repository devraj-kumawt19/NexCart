import React from 'react';
import { useShop } from '../../hooks/useShop';

export interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  currency?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function PriceDisplay({
  price,
  originalPrice,
  currency: propCurrency,
  size = 'sm',
  className = '',
}: PriceDisplayProps) {
  const shop = useShop();
  const activeCurrency = propCurrency || shop.currency || '$';

  const hasDiscount = originalPrice !== undefined && originalPrice > price;

  const sizeClasses = {
    xs: {
      price: 'text-xs font-semibold',
      original: 'text-[9px]',
    },
    sm: {
      price: 'text-sm font-semibold',
      original: 'text-[11px]',
    },
    md: {
      price: 'text-base font-semibold',
      original: 'text-xs',
    },
    lg: {
      price: 'text-lg font-semibold',
      original: 'text-sm',
    },
    xl: {
      price: 'text-2xl font-semibold',
      original: 'text-base',
    },
  };

  return (
    <div className={`inline-flex items-baseline gap-2 font-mono ${className}`}>
      {/* Current/Sale Price */}
      <span className={`font-display text-base-ink ${sizeClasses[size].price}`}>
        {activeCurrency}
        {price.toFixed(2)}
      </span>

      {/* Original Price Strikethrough */}
      {hasDiscount && originalPrice !== undefined && (
        <span className={`text-muted-ink line-through decoration-muted-ink/40 ${sizeClasses[size].original}`}>
          {activeCurrency}
          {originalPrice.toFixed(2)}
        </span>
      )}
    </div>
  );
}
