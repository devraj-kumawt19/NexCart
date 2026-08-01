import React from 'react';
import Card from './Card';
import PriceDisplay from './PriceDisplay';
import Rating from './Rating';

export interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  name: string;
  price: number;
  images: string[];
  originalPrice?: number;
  rating?: number;
  reviewsCount?: number;
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(({
  id,
  name,
  price,
  images,
  originalPrice,
  rating,
  reviewsCount,
  className = '',
  ...props
}, ref) => {
  const imageUrl = images[0] || '';

  return (
    <div
      ref={ref}
      className={`group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded-md cursor-pointer ${className}`}
      {...props}
    >
      <Card 
        padding="none" 
        hoverable 
        className="overflow-hidden flex flex-col h-full border border-base-ink/10"
      >
        {/* Product Image Frame */}
        <div className="relative aspect-square w-full bg-surface-light overflow-hidden flex items-center justify-center border-b border-base-ink/5">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt=""
              loading="lazy"
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="text-muted-ink text-xs font-mono">NO IMAGE</div>
          )}
        </div>

        {/* Content Panel */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div className="flex flex-col gap-1">
            {rating !== undefined && (
              <Rating rating={rating} reviewsCount={reviewsCount} size="sm" />
            )}
            
            <h3 className="font-sans text-xs font-medium text-base-ink line-clamp-2 leading-tight uppercase tracking-wider">
              {name}
            </h3>
          </div>

          <div className="mt-3 flex items-baseline justify-between">
            <PriceDisplay 
              price={price} 
              originalPrice={originalPrice} 
            />
          </div>
        </div>
      </Card>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
