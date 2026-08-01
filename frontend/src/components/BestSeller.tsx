import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop, Product } from '../hooks/useShop';
import SectionHeader from './ui/SectionHeader';
import ProductCard from './ui/ProductCard';
import Skeleton from './ui/Skeleton';
import EmptyState from './ui/EmptyState';
import Button from './ui/Button';

export default function BestSeller() {
  const navigate = useNavigate();
  const { products } = useShop();
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (products && products.length > 0) {
      const filtered = products.filter((item) => item.bestseller);
      setBestSellers(filtered.slice(0, 5));
      setLoading(false);
    } else {
      // Prevent infinite loading state if catalog is empty
      const timer = setTimeout(() => {
        setLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [products]);

  const skeletonItems = Array.from({ length: 5 }, (_, i) => i);

  return (
    <section className="my-16" aria-labelledby="bestsellers-heading">
      {/* Title */}
      <div className="py-8">
        <SectionHeader
          id="bestsellers-heading"
          title="Bestsellers"
          subtitle="Discover our best-selling products — customer favorites trusted for their quality, style, and unbeatable value."
          aligned="center"
        />
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-8">
          {skeletonItems.map((idx) => (
            <div key={idx} className="flex flex-col gap-3">
              <Skeleton variant="rect" className="aspect-square rounded-md w-full" />
              <div className="flex flex-col gap-1.5 mt-1">
                <Skeleton variant="text" className="h-3 w-1/3" />
                <Skeleton variant="text" className="h-4 w-3/4" />
                <Skeleton variant="text" className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && bestSellers.length === 0 && (
        <div className="py-12">
          <EmptyState
            title="No Bestsellers Available"
            description="We don't have any bestseller items available at the moment. Please explore our other arrivals."
          />
        </div>
      )}

      {/* Populated Product Cards (Mobile Scrollable Carousel, Desktop Grid) */}
      {!loading && bestSellers.length > 0 && (
        <div className="flex flex-col gap-8">
          <div className="flex overflow-x-auto sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-8 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none">
            {bestSellers.map((item) => (
              <Link
                key={item._id}
                to={`/product/${item._id}`}
                className="min-w-[70vw] sm:min-w-0 snap-start shrink-0 sm:shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded-md"
                aria-label={`View product details for ${item.name}`}
              >
                <ProductCard
                  id={item._id}
                  images={item.image}
                  name={item.name}
                  price={item.price}
                  rating={5}
                  reviewsCount={124}
                />
              </Link>
            ))}
          </div>

          {/* View All CTA */}
          <div className="flex items-center justify-center mt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('/collection')}
              aria-label="View all best selling product items"
              className="px-8 border-base-ink/10 text-muted-ink hover:text-base-ink hover:border-base-ink/30 font-semibold"
            >
              View All Bestsellers
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
