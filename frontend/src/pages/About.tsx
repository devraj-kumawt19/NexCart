import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ShieldCheck, Truck, HeartHandshake, Compass, ArrowRight } from 'lucide-react';
import { assets } from '../assets/assets';
import { useShop } from '../hooks/useShop';
import SectionHeader from '../components/ui/SectionHeader';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function About() {
  const navigate = useNavigate();
  const { products } = useShop();

  const valuesList = [
    {
      icon: <Award className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: 'Uncompromising Quality',
      desc: 'We curate garments built from high-density weave long-staple cottons, premium wools, and structured fabrics designed to retain shape and structure across seasons.',
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: 'Secure Transactions',
      desc: 'Our checkouts use 256-bit SSL encryption. We integrate Stripe and Razorpay checkout gateways, protecting credentials and transaction data.',
    },
    {
      icon: <Truck className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: 'Fast Logistics',
      desc: 'Through coordinated regional distribution center partnerships, all catalog shipments are dispatched for standard delivery in 3–5 business days.',
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: 'Responsive Support',
      desc: 'Our styling assistants and support desk are available round-the-clock to guide capsule sizing decisions and handle pre-paid return claims.',
    },
  ];

  return (
    <main className="py-8 flex flex-col gap-12" aria-labelledby="about-heading">
      
      {/* ─── Hero Section ────────────────────────────────────────────── */}
      <section className="text-center flex flex-col items-center gap-4 py-6 border-b border-base-ink/10" aria-label="Brand Introduction">
        <SectionHeader
          id="about-heading"
          title="About Buyora"
          aligned="center"
          showDivider={false}
        />
        <p className="font-sans text-sm md:text-base text-muted-ink max-w-2xl leading-relaxed">
          We curate timeless, premium capsule garments designed to elevate your everyday presence with geometric simplicity, organic textures, and functional elegance.
        </p>
      </section>

      {/* ─── Our Story Section (Responsive Split) ────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center" aria-label="Our Story">
        {/* Story Illustration Image */}
        <div className="rounded-sm overflow-hidden border border-base-ink/10 shadow-sm aspect-[4/3] md:aspect-auto">
          <img
            src={assets.about_img}
            alt="Buyora textile design studio craftsmanship detail"
            className="w-full h-full object-cover block hover:scale-102 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Story Text */}
        <div className="flex flex-col gap-5">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-focal-accent">
            Est. 2024
          </span>
          <h2 className="font-display text-2xl font-semibold text-base-ink uppercase tracking-wide">
            Our Story & Vision
          </h2>
          <p className="font-sans text-xs text-muted-ink leading-relaxed">
            Buyora was founded on a simple conviction: luxury should not rely on seasonal excess or fast-fashion wastefulness. We set out to create an alternative — a catalog of capsule apparel built upon fine structural integrity, monochrome palettes, and micro-chamfer details.
          </p>
          <p className="font-sans text-xs text-muted-ink leading-relaxed">
            By collaborating directly with textile mills and logistics handlers, we bypass markup tiers to deliver high-end editorial garments at fair price points. Our vision is to serve as the structural framework for a sustainable, timeless wardrobe.
          </p>
        </div>
      </section>

      {/* ─── Why Choose Us Value Grid ────────────────────────────────── */}
      <section className="flex flex-col gap-6" aria-label="Our Value Pillars">
        <SectionHeader title="Why Choose Us" showDivider={true} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {valuesList.map((item, idx) => (
            <Card
              key={idx}
              padding="sm"
              className="border border-base-ink/10 flex flex-col gap-3 hover:border-base-ink/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-surface-light/40 border border-base-ink/5 rounded-sm" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-base-ink">
                  {item.title}
                </h3>
              </div>
              <p className="font-sans text-xs text-muted-ink leading-relaxed">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─── Statistics Counter Panel ────────────────────────────────── */}
      <section className="bg-surface-light/40 border border-base-ink/10 rounded-sm p-8" aria-label="Buyora Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {/* Curated Products statistic (Real dynamic data) */}
          <div className="flex flex-col gap-1">
            <span className="font-mono text-3xl font-bold text-base-ink">
              {products.length || 50}+
            </span>
            <span className="font-sans text-[10px] uppercase tracking-wider text-muted-ink font-semibold">
              Curated Apparel Items
            </span>
          </div>

          {/* Regional Hubs (Authentic/Static) */}
          <div className="flex flex-col gap-1 border-t sm:border-t-0 sm:border-l sm:border-r border-base-ink/10 pt-4 sm:pt-0">
            <span className="font-mono text-3xl font-bold text-base-ink">
              1
            </span>
            <span className="font-sans text-[10px] uppercase tracking-wider text-muted-ink font-semibold">
              Central Distribution Hub
            </span>
          </div>

          {/* Customer Satisfaction (Est. placeholder) */}
          <div className="flex flex-col gap-1 border-t sm:border-t-0 pt-4 sm:pt-0">
            <span className="font-mono text-3xl font-bold text-base-ink">
              99.4%
            </span>
            <div className="flex flex-col items-center gap-0.5">
              <span className="font-sans text-[10px] uppercase tracking-wider text-muted-ink font-semibold">
                Delivery Success Rate
              </span>
              <span className="font-sans text-[8px] text-muted-ink italic">
                (Project estimate)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer CTA Box ─────────────────────────────────────────── */}
      <section className="text-center py-8 flex flex-col items-center gap-4 border-t border-base-ink/10" aria-label="Next Actions">
        <h3 className="font-display text-lg font-semibold text-base-ink uppercase tracking-wide">
          Ready to Build Your Capsule?
        </h3>
        <p className="font-sans text-xs text-muted-ink max-w-md leading-relaxed mb-2">
          Explore our range of structured shirts, minimal outerwear, and clean denim separates designed for modular mix-and-match wear.
        </p>
        
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/collection')}
            rightIcon={<ArrowRight className="h-4 w-4 stroke-[1.8]" />}
            className="font-semibold px-8"
          >
            Browse Collections
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/contact')}
            className="text-muted-ink hover:text-base-ink text-xs uppercase tracking-widest font-bold"
          >
            Contact Us
          </Button>
        </div>
      </section>

    </main>
  );
}
