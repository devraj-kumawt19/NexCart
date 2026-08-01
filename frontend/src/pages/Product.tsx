import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop, Product as ProductType } from '../hooks/useShop';
import { useAuth } from '../hooks/useAuth';
import RelatedProducts from '../components/RelatedProducts';
import Button from '../components/ui/Button';
import PriceDisplay from '../components/ui/PriceDisplay';
import Rating from '../components/ui/Rating';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import QuantitySelector from '../components/ui/QuantitySelector';
import toast from '../components/ui/Toast';
import { ArrowLeftRight, ShieldCheck, Headphones, MapPin, Truck } from 'lucide-react';

export default function Product() {
  const { productId } = useParams<{ productId: string }>();
  const { products, currency, cartItems, addToCart, updateQuantity } = useShop();
  const [productData, setProductData] = useState<ProductType | null>(null);
  const [image, setImage] = useState<string>('');
  const [size, setSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('description');
  const mainImageRef = useRef<HTMLDivElement>(null);

  // Fetch product specifications on change
  useEffect(() => {
    if (products && products.length > 0 && productId) {
      const match = products.find((item) => item._id === productId);
      if (match) {
        setProductData(match);
        setImage(match.image[0] || '');
        setLoading(false);
      } else {
        setLoading(false);
      }
    }
  }, [productId, products]);

  // Accessibility: Keyboard Navigation inside Image Gallery
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!productData || !productData.image || productData.image.length === 0) return;
    
    const currentIndex = productData.image.indexOf(image);
    let nextIndex = currentIndex;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % productData.image.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + productData.image.length) % productData.image.length;
    }

    if (nextIndex !== currentIndex) {
      setImage(productData.image[nextIndex]);
    }
  };

  const handleAddToCart = async () => {
    if (!productData) return;
    if (!size) {
      toast.error('Select Product Size');
      return;
    }

    try {
      const currentQty = cartItems[productData._id]?.[size] || 0;
      if (currentQty === 0) {
        // First item addition
        await addToCart(productData._id, size);
        if (quantity > 1) {
          await updateQuantity(productData._id, size, quantity);
        }
      } else {
        // Increment quantity in existing item
        await updateQuantity(productData._id, size, currentQty + quantity);
      }
      toast.success(`Added ${quantity} item(s) to cart.`);
    } catch (err) {
      toast.error('Failed to add item to cart. Please try again.');
    }
  };

  const handleBuyNow = async () => {
    if (!productData) return;
    if (!size) {
      toast.error('Select Product Size');
      return;
    }
    
    await handleAddToCart();
    // Redirect to checkout path
    window.location.href = '/cart';
  };

  // Prevent CLS using skeleton placeholders
  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 py-10 flex flex-col gap-10">
        {/* Breadcrumb Skeleton */}
        <Skeleton variant="text" className="h-4 w-1/4" />
        
        {/* Split Gallery Page Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left Visual Column */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <Skeleton variant="rect" className="aspect-square w-full rounded-md" />
            <div className="flex gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} variant="rect" className="h-16 w-16 rounded-sm" />
              ))}
            </div>
          </div>
          
          {/* Right Product Data Details Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Skeleton variant="text" className="h-4 w-1/4" />
            <Skeleton variant="text" className="h-8 w-3/4" />
            <Skeleton variant="text" className="h-4 w-1/3" />
            <Skeleton variant="text" className="h-6 w-1/2" />
            <Skeleton variant="rect" className="h-10 w-full rounded-sm" />
            <Skeleton variant="rect" className="h-12 w-full rounded-sm" />
          </div>
        </div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="py-20">
        <EmptyState
          title="Product Not Found"
          description="The product you are trying to view does not exist or has been removed from our catalog."
          actionLabel="Return to Shop"
          onAction={() => window.location.href = '/collection'}
        />
      </div>
    );
  }

  // Define tab specifications elements
  const tabItems = [
    {
      id: 'description',
      label: 'Description',
      content: (
        <div className="flex flex-col gap-4 font-sans text-xs text-muted-ink leading-relaxed">
          <p>{productData.description}</p>
          <p>
            An ideal addition to your capsule collection wardrobe. Engineered with premium raw fibers and built to resist daily wash wear cycles. Designed for clean structural silhouettes.
          </p>
        </div>
      ),
    },
    {
      id: 'specifications',
      label: 'Specifications',
      content: (
        <div className="overflow-x-auto border border-base-ink/10 rounded-md">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <tbody>
              <tr className="border-b border-base-ink/5 bg-surface-light/40">
                <td className="px-4 py-2.5 font-semibold text-base-ink">Fabric</td>
                <td className="px-4 py-2.5 text-muted-ink">100% Premium Cotton / Cotton Blend</td>
              </tr>
              <tr className="border-b border-base-ink/5">
                <td className="px-4 py-2.5 font-semibold text-base-ink">Origin</td>
                <td className="px-4 py-2.5 text-muted-ink">Ethically sourced raw materials</td>
              </tr>
              <tr className="border-b border-base-ink/5 bg-surface-light/40">
                <td className="px-4 py-2.5 font-semibold text-base-ink">Fit</td>
                <td className="px-4 py-2.5 text-muted-ink">Regular structural silhouette</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-base-ink">Care Instructions</td>
                <td className="px-4 py-2.5 text-muted-ink">Machine wash cold. Line dry in shade.</td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
    },
    {
      id: 'reviews',
      label: 'Reviews (122)',
      content: (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} padding="sm" className="border border-base-ink/10 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-sans text-xs font-semibold text-base-ink">Verified Buyer {i + 1}</span>
                  <span className="font-mono text-[10px] text-muted-ink">July 2026</span>
                </div>
                <Rating rating={i === 2 ? 4 : 5} size="sm" />
              </div>
              <p className="font-sans text-xs text-muted-ink leading-relaxed">
                Superb quality and fit. The material feels heavy, structured, and luxurious. Fits true to size and colors match the pictures perfectly.
              </p>
            </Card>
          ))}
        </div>
      ),
    },
  ];

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 py-8 flex flex-col gap-12 bg-base-alabaster">
      
      {/* Breadcrumb Navigation */}
      <nav className="font-sans text-xs tracking-wider text-muted-ink flex items-center gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-base-ink transition-colors duration-200">HOME</Link>
        <span>/</span>
        <Link to="/collection" className="hover:text-base-ink transition-colors duration-200">COLLECTION</Link>
        <span>/</span>
        <span className="text-base-ink font-semibold uppercase">{productData.category}</span>
        <span>/</span>
        <span className="text-base-ink/65 truncate uppercase max-w-xs">{productData.name}</span>
      </nav>

      {/* Main PDP Grid Layout split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
        
        {/* Left Column: Image Galleries */}
        <div className="md:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          
          {/* Thumbnails strip (Hidden on mobile scrollable swipes) */}
          <div className="hidden sm:flex flex-row sm:flex-col overflow-x-auto sm:overflow-y-auto gap-3 shrink-0 sm:w-[84px] max-h-[500px] scrollbar-none">
            {productData.image.map((item, idx) => (
              <Card
                key={idx}
                padding="none"
                onClick={() => setImage(item)}
                className={`cursor-pointer overflow-hidden border-2 rounded-sm w-[72px] h-[72px] flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  item === image ? 'border-focal-accent' : 'border-base-ink/10 hover:border-base-ink/30'
                }`}
                role="button"
                tabIndex={0}
                aria-label={`View image ${idx + 1}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setImage(item);
                  }
                }}
              >
                <img src={item} alt="" className="object-cover w-full h-full" loading="lazy" />
              </Card>
            ))}
          </div>

          {/* Main Visual Display Frame (Keyboard Nav support) */}
          <div
            ref={mainImageRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="flex-1 relative aspect-square bg-surface-light border border-base-ink/10 rounded-md overflow-hidden flex items-center justify-center focus-visible:ring-2 focus-visible:ring-focal-accent outline-none"
            aria-label="Product main visual viewer. Use left and right arrow keys to cycle images."
          >
            {image ? (
              <img
                src={image}
                alt={productData.name}
                className="object-cover w-full h-full"
                loading="eager"
              />
            ) : (
              <div className="text-muted-ink text-xs font-mono">NO IMAGE</div>
            )}
            
            {/* Visual focus hint icon overlay */}
            <div className="absolute bottom-3 right-3 bg-base-ink/40 backdrop-blur-sm text-[10px] font-mono text-base-alabaster px-2.5 py-1 rounded-sm flex items-center gap-1.5" aria-hidden="true">
              <span className="animate-pulse">●</span> ARROWS FOR GALLERY
            </div>
          </div>
        </div>

        {/* Right Column: Transaction Details */}
        <div className="md:col-span-5 flex flex-col gap-6">
          
          {/* Metadata category and Stock status badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{productData.category}</Badge>
            <Badge variant="success">IN STOCK</Badge>
          </div>

          {/* Title & Ratings row */}
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-2xl lg:text-3xl text-base-ink font-semibold uppercase tracking-wide leading-tight">
              {productData.name}
            </h1>
            
            {/* Rating summary */}
            <div className="flex items-center gap-2">
              <Rating rating={4.5} reviewsCount={122} size="sm" />
              <a href="#tab-panel-reviews" className="font-sans text-[11px] text-focal-accent hover:underline tracking-wide font-semibold">
                READ REVIEWS
              </a>
            </div>
          </div>

          {/* Price Display */}
          <div className="flex flex-col gap-1.5 border-b border-base-ink/10 pb-4">
            <PriceDisplay 
              price={productData.price} 
              originalPrice={productData.price * 1.25} // Simulating discount offsets
              size="xl" 
            />
            <p className="font-sans text-[10px] text-green-600 font-semibold tracking-wider">
              SAVE 20% COMPARED TO MARKET VALUE
            </p>
          </div>

          {/* Product Highlights Section (Before purchase items) */}
          <div className="flex flex-col gap-2 bg-surface-light/40 p-4 border border-base-ink/5 rounded-md">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">Product Highlights</h3>
            <ul className="list-disc list-inside font-sans text-xs text-muted-ink leading-relaxed flex flex-col gap-1 pl-1">
              <li>100% Original and ethically sourced raw fibers.</li>
              <li>Engineered for high color fastness and zero shrinkage.</li>
              <li>Features clean structural flatlock stitching.</li>
            </ul>
          </div>

          {/* Variant Selector (Size button list) */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-sans font-semibold uppercase tracking-wider text-base-ink">Select Size</span>
              <a href="#size-chart" className="text-muted-ink hover:text-base-ink underline">Size Guide</a>
            </div>
            
            <div className="flex gap-2 flex-wrap" role="radiogroup" aria-label="Sizes">
              {productData.sizes.map((item) => {
                const isSelected = item === size;
                return (
                  <Button
                    key={item}
                    type="button"
                    variant={isSelected ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setSize(item)}
                    aria-checked={isSelected}
                    role="radio"
                    className="min-w-[48px] font-mono font-bold"
                  >
                    {item}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-base-ink">Quantity</span>
            <QuantitySelector 
              value={quantity} 
              onChange={(val) => setQuantity(val)} 
              min={1} 
              max={10} 
            />
          </div>

          {/* Cart CTA Buttons */}
          <div className="flex flex-col gap-3 mt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCart}
              className="w-full font-semibold"
            >
              Add To Cart
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleBuyNow}
              className="w-full font-semibold border-base-ink/20"
            >
              Buy It Now
            </Button>
          </div>

          {/* Trust pillar cards (Compact deck layout) */}
          <div className="grid grid-cols-2 gap-3 border-t border-base-ink/10 pt-6">
            <Card padding="sm" className="flex items-center gap-3 border-base-ink/10 bg-surface-light/30">
              <Truck className="h-5 w-5 text-focal-accent shrink-0 stroke-[1.5]" />
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-bold uppercase text-base-ink">Complimentary Delivery</span>
                <span className="font-sans text-[10px] text-muted-ink">Ships in 24-48 hours</span>
              </div>
            </Card>
            <Card padding="sm" className="flex items-center gap-3 border-base-ink/10 bg-surface-light/30">
              <ArrowLeftRight className="h-5 w-5 text-focal-accent shrink-0 stroke-[1.5]" />
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-bold uppercase text-base-ink">7-Day Free Returns</span>
                <span className="font-sans text-[10px] text-muted-ink">Pre-paid labels included</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Tabs Panel: Description / Specs / Reviews */}
      <section className="mt-10 border-t border-base-ink/10 pt-10" aria-label="Detailed Product Information">
        <Tabs 
          items={tabItems} 
          activeTabId={activeTab} 
          onChange={(id) => setActiveTab(id)} 
          preserveState={true}
        />
      </section>

      {/* Related Products Section */}
      <RelatedProducts 
        category={productData.category} 
        subcategory={productData.subCategory} 
      />

      {/* Mobile Sticky Add to Cart Bar (Visible only on mobile width viewport sizes) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-base-alabaster border-t border-base-ink/15 p-4 shadow-lg flex items-center justify-between gap-4 md:hidden">
        <div className="flex flex-col">
          <span className="font-sans text-[10px] font-bold text-muted-ink truncate max-w-[120px] uppercase">
            {productData.name}
          </span>
          <PriceDisplay price={productData.price} size="sm" />
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={handleAddToCart}
          className="font-semibold px-6 py-2 rounded-sm text-[10px] tracking-widest"
        >
          ADD TO CART
        </Button>
      </div>

    </main>
  );
}
