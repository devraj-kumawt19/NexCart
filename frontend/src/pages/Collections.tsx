import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop, Product } from '../hooks/useShop';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ui/ProductCard';
import Card from '../components/ui/Card';
import Chip from '../components/ui/Chip';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Drawer from '../components/ui/Drawer';
import { SlidersHorizontal } from 'lucide-react';

export default function Collections() {
  const { search, showSearch, backendUrl } = useShop();
  const location = useLocation();

  // Core MERN catalog state
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  // Filter local states
  const [category, setCategory] = useState<string[]>([]);
  const [subCategory, setSubCategory] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortType, setSortType] = useState<string>('relavent');

  // Mobile Drawer State
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  // Handoff Check: Pre-populate category state from location transitions (e.g. Hero category link)
  useEffect(() => {
    if (location.state && (location.state as any).initialCategory) {
      const initCat = (location.state as any).initialCategory;
      setCategory([initCat]);
    }
  }, [location.state]);

  // Fetch paginated products from API
  const fetchProducts = async (pageNumber: number) => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/product/list?page=${pageNumber}&limit=10`);
      const data = await res.json();
      
      if (data.products.length === 0) {
        setHasMore(false);
      } else {
        setProducts(prev => {
          // Avoid appending duplicates if re-mounting
          const existingIds = new Set(prev.map(p => p._id));
          const newProducts = data.products.filter((p: Product) => !existingIds.has(p._id));
          return [...prev, ...newProducts];
        });
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
    setLoading(false);
  };

  // Initial fetch on mount
  useEffect(() => {
    fetchProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Infinite Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 250 &&
        hasMore &&
        !loading
      ) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchProducts(nextPage);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page, hasMore, loading]);

  // ─── Toggles & Clears ──────────────────────────────────────────────────────────

  const toggleCategory = useCallback((val: string) => {
    setCategory(prev => 
      prev.includes(val) ? prev.filter(item => item !== val) : [...prev, val]
    );
  }, []);

  const toggleSubCategory = useCallback((val: string) => {
    setSubCategory(prev => 
      prev.includes(val) ? prev.filter(item => item !== val) : [...prev, val]
    );
  }, []);

  const clearAllFilters = useCallback(() => {
    setCategory([]);
    setSubCategory([]);
    setMinPrice(0);
    setMaxPrice(10000);
  }, []);

  // ─── Derived Memoised Filters (Minimal State approach) ─────────────────────────

  const filteredProducts = useMemo(() => {
    let copy = products.slice();

    // 1. Search Filter
    if (showSearch && search) {
      copy = copy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    // 2. Category Filter
    if (category.length > 0) {
      copy = copy.filter(item => category.includes(item.category));
    }

    // 3. Subcategory Filter
    if (subCategory.length > 0) {
      copy = copy.filter(item => subCategory.includes(item.subCategory));
    }

    // 4. Price range Filter
    if (minPrice > 0 || maxPrice < 10000) {
      copy = copy.filter(item => item.price >= minPrice && item.price <= maxPrice);
    }

    // 5. Sorting
    if (sortType === 'low-high') {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      copy.sort((a, b) => b.price - a.price);
    }

    return copy;
  }, [products, category, subCategory, search, showSearch, minPrice, maxPrice, sortType]);

  // ─── Derive Active Chips list ──────────────────────────────────────────────────

  const activeChips = useMemo(() => {
    const chips: Array<{ label: string; type: 'cat' | 'sub' | 'price'; value: string }> = [];
    category.forEach(cat => chips.push({ label: cat, type: 'cat', value: cat }));
    subCategory.forEach(sub => chips.push({ label: sub, type: 'sub', value: sub }));
    if (minPrice > 0 || maxPrice < 10000) {
      chips.push({ label: `Price: ₹${minPrice}-₹${maxPrice}`, type: 'price', value: '' });
    }
    return chips;
  }, [category, subCategory, minPrice, maxPrice]);

  const removeChip = useCallback((chip: { label: string; type: 'cat' | 'sub' | 'price'; value: string }) => {
    if (chip.type === 'cat') toggleCategory(chip.value);
    if (chip.type === 'sub') toggleSubCategory(chip.value);
    if (chip.type === 'price') {
      setMinPrice(0);
      setMaxPrice(10000);
    }
  }, [toggleCategory, toggleSubCategory]);

  // ─── Filter Form Fields Layout (Shared between Desktop sidebar & Mobile Drawer) ────

  const renderFilters = () => (
    <div className="flex flex-col gap-5">
      {/* Categories group */}
      <Card padding="sm" className="border border-base-ink/10 flex flex-col gap-3">
        <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">Categories</h3>
        <div className="flex flex-col gap-2.5 font-sans text-xs text-muted-ink" role="group" aria-label="Product categories">
          {['Men', 'Women', 'Kids'].map(cat => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={category.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-3.5 h-3.5 border-base-ink/20 focus-visible:ring-focal-accent"
              />
              <span className="font-medium text-base-ink">{cat}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Product subcategory type group */}
      <Card padding="sm" className="border border-base-ink/10 flex flex-col gap-3">
        <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">Product Type</h3>
        <div className="flex flex-col gap-2.5 font-sans text-xs text-muted-ink" role="group" aria-label="Product types">
          {['Topwear', 'Bottomwear', 'Winterwear'].map(sub => (
            <label key={sub} className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={subCategory.includes(sub)}
                onChange={() => toggleSubCategory(sub)}
                className="w-3.5 h-3.5 border-base-ink/20 focus-visible:ring-focal-accent"
              />
              <span className="font-medium text-base-ink">{sub}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Price range min max group */}
      <Card padding="sm" className="border border-base-ink/10 flex flex-col gap-3">
        <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">Price Range</h3>
        <div className="flex gap-2 items-center">
          <div className="flex flex-col gap-1 w-full">
            <span className="font-sans text-[9px] uppercase tracking-wider text-muted-ink">Min Price</span>
            <Input
              type="number"
              placeholder="0"
              value={minPrice || ''}
              onChange={e => setMinPrice(Number(e.target.value))}
              className="text-xs py-1.5 px-2 bg-base-alabaster"
              aria-label="Minimum price range"
            />
          </div>
          <span className="text-muted-ink mt-4">-</span>
          <div className="flex flex-col gap-1 w-full">
            <span className="font-sans text-[9px] uppercase tracking-wider text-muted-ink">Max Price</span>
            <Input
              type="number"
              placeholder="10000"
              value={maxPrice || ''}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="text-xs py-1.5 px-2 bg-base-alabaster"
              aria-label="Maximum price range"
            />
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <main className="py-8 flex flex-col gap-6" aria-labelledby="collections-title">
      
      {/* ─── Page Header Row ─────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 border-b border-base-ink/10 pb-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <SectionHeader
            id="collections-title"
            title="All Collections"
            showDivider={false}
          />
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs text-muted-ink">
              Showing <span className="font-bold text-base-ink">{filteredProducts.length}</span> items
            </span>
            
            {/* Desktop Sort select */}
            <select
              value={sortType}
              onChange={e => setSortType(e.target.value)}
              className="border border-base-ink/15 rounded-sm px-3 py-1.5 text-xs bg-base-alabaster text-base-ink font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent select-none"
              aria-label="Sort product listings"
            >
              <option value="relavent">Relevance</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* ─── Filter chips row (Clear All buttons) ──────────────────── */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-1">
            {activeChips.map((chip, idx) => (
              <Chip
                key={idx}
                label={chip.label}
                onDelete={() => removeChip(chip)}
              />
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-focal-accent hover:underline text-[10px] tracking-widest px-2 py-1 uppercase font-bold"
            >
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* ─── Mobile Control sticky bar (Drawer trigger) ─────────────── */}
      <div className="flex items-center gap-3 md:hidden sticky top-16 z-20 bg-base-alabaster/95 backdrop-blur-md py-3 px-1 border-b border-base-ink/5">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsFilterDrawerOpen(true)}
          leftIcon={<SlidersHorizontal className="h-3.5 w-3.5 stroke-[1.5]" />}
          className="w-full flex items-center justify-center font-bold"
          aria-label="Open filter settings panel"
        >
          Filters
        </Button>
      </div>

      {/* ─── Split Core Layout grid ──────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Desktop Left Sidebar */}
        <aside className="md:col-span-3 hidden md:flex flex-col gap-6" aria-label="Filters sidebar">
          {renderFilters()}
        </aside>

        {/* Right Products list results */}
        <section className="md:col-span-9" aria-label="Product Search Results">
          
          {/* Loading Skeletons */}
          {products.length === 0 && loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
              {Array.from({ length: 8 }).map((_, idx) => (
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

          {/* Empty Results state */}
          {filteredProducts.length === 0 && !loading && (
            <div className="py-12">
              <EmptyState
                title="No Products Found"
                description="We couldn't find any products matching your active filters. Try clearing some selections or search terms."
                actionLabel="Reset All Filters"
                onAction={clearAllFilters}
              />
            </div>
          )}

          {/* Populated ProductCard Grid */}
          {filteredProducts.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-8">
              {filteredProducts.map((item) => (
                <Link
                  key={item._id}
                  to={`/product/${item._id}`}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded-md"
                  aria-label={`View product details for ${item.name}`}
                >
                  <ProductCard
                    id={item._id}
                    images={item.image}
                    name={item.name}
                    price={item.price}
                    rating={4.4}
                    reviewsCount={72}
                  />
                </Link>
              ))}
            </div>
          )}

          {/* Loading pagination footer spinner */}
          {products.length > 0 && loading && (
            <div className="flex justify-center items-center py-10" role="status" aria-live="polite">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-focal-accent border-t-transparent mr-2" />
              <span className="font-sans text-xs text-muted-ink uppercase tracking-widest font-semibold">
                Loading more items...
              </span>
            </div>
          )}

        </section>
      </div>

      {/* ─── Mobile Filters Drawer ───────────────────────────────────── */}
      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        position="right"
        size="sm"
        title="Filter Items"
      >
        <div className="flex flex-col gap-6 h-full pb-8 justify-between">
          <div className="flex-1 overflow-y-auto pr-1">
            {renderFilters()}
          </div>
          
          <Button
            variant="primary"
            size="sm"
            className="w-full font-bold py-3 mt-4"
            onClick={() => setIsFilterDrawerOpen(false)}
          >
            Apply Filters ({filteredProducts.length})
          </Button>
        </div>
      </Drawer>

    </main>
  );
}
