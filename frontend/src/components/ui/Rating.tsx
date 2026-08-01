import React from 'react';
import { Star } from 'lucide-react';

export interface RatingProps {
  rating: number;
  reviewsCount?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export default function Rating({
  rating,
  reviewsCount,
  size = 'md',
  className = '',
}: RatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const starSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
  };

  const label = reviewsCount !== undefined 
    ? `${rating} out of 5 stars from ${reviewsCount} reviews`
    : `${rating} out of 5 stars`;

  return (
    <div 
      className={`inline-flex items-center gap-1 ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="flex gap-0.5">
        {stars.map((index) => {
          const isFilled = index <= Math.round(rating);
          return (
            <Star
              key={index}
              className={`${starSizeClasses[size]} ${
                isFilled 
                  ? 'fill-focal-accent text-focal-accent' 
                  : 'text-base-ink/10 fill-base-ink/5'
              } stroke-[1.5]`}
              aria-hidden="true"
            />
          );
        })}
      </div>

      {reviewsCount !== undefined && (
        <span className="font-mono text-[10px] text-muted-ink pl-1">
          ({reviewsCount})
        </span>
      )}
    </div>
  );
}
