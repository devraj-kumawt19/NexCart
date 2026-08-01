import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop, Product } from '../hooks/useShop';
import SectionHeader from './ui/SectionHeader';
import ProductCard from './ui/ProductCard';

interface RelatedProductsProps {
  category: string;
  subcategory: string;
}

export default function RelatedProducts({ category, subcategory }: RelatedProductsProps) {
  const { products } = useShop();
  const [related, setRelated] = useState<Product[]>([]);

  useEffect(() => {
    if (products && products.length > 0) {
      let filtered = products.filter((item) => item.category === category);
      filtered = filtered.filter((item) => item.subCategory === subcategory);
      setRelated(filtered.slice(0, 5));
    }
  }, [products, category, subcategory]);

  if (related.length === 0) return null;

  return (
    <section className="my-16" aria-labelledby="related-products-heading">
      {/* Title */}
      <div className="py-8">
        <SectionHeader
          id="related-products-heading"
          title="You May Also Like"
          subtitle="Discover related products hand-picked to match your style interest."
          aligned="center"
        />
      </div>

      {/* Responsive grid mapping cards (Mobile swipeable carousel scrollable) */}
      <div className="flex overflow-x-auto sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-8 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none">
        {related.map((item) => (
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
              rating={4.2}
              reviewsCount={64}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
