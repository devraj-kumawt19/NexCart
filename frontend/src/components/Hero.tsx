import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import Button from './ui/Button';

export default function Hero() {
  const navigate = useNavigate();
  const categories = ['Men', 'Women', 'Kids'];

  return (
    <div className="flex flex-col gap-6 my-6">
      {/* Split Hero Block */}
      <div className="flex flex-col sm:flex-row border border-base-ink/10 rounded-md bg-base-alabaster overflow-hidden">
        {/* Left Content Side */}
        <div className="w-full sm:w-1/2 flex items-center justify-center py-12 sm:py-0 px-6 sm:px-12 text-left">
          <div className="flex flex-col gap-4 max-w-md">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-focal-accent" aria-hidden="true" />
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-ink font-semibold">
                Best of Buyora
              </p>
            </div>
            
            <h1 className="font-display text-4xl lg:text-5xl text-base-ink leading-tight font-semibold uppercase tracking-wide">
              This Season’s Picks
            </h1>
            
            <p className="font-sans text-xs text-muted-ink leading-relaxed">
              Discover a curated range of high-craftsmanship essentials designed to elevate your everyday visual rhythm.
            </p>

            {/* Split CTAs */}
            <div className="mt-2 flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/collection')}
                aria-label="Shop the collection now"
              >
                Shop Collection
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate('/about')}
                aria-label="Learn about our brand story"
              >
                Our Story
              </Button>
            </div>
          </div>
        </div>
        
        {/* Right Image Side */}
        <div className="w-full sm:w-1/2 relative aspect-[4/3] sm:aspect-auto">
          <img 
            className="w-full h-full object-cover" 
            src={assets.hero_imagee} 
            alt="Featured seasonal outfits showcase" 
            loading="eager"
          />
        </div>
      </div>

      {/* Category Shortcut Pill Tags */}
      <div className="flex flex-col items-center justify-center gap-2 text-center py-2 border-b border-base-ink/5">
        <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-muted-ink">
          Jump To Category
        </p>
        <div className="flex items-center justify-center gap-2.5 flex-wrap">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant="secondary"
              size="sm"
              onClick={() => navigate('/collection', { state: { initialCategory: cat } })}
              className="rounded-full border-base-ink/10 text-muted-ink hover:text-base-ink hover:border-base-ink/30 px-5 py-1.5 text-[10px] tracking-widest"
              aria-label={`Filter catalog by ${cat}`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
