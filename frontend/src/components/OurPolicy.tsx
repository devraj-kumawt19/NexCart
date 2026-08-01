import React from 'react';
import { ArrowLeftRight, ShieldCheck, Headphones } from 'lucide-react';
import Card from './ui/Card';

export default function OurPolicy() {
  const policies = [
    {
      icon: <ArrowLeftRight className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: 'Complimentary Exchanges',
      description: 'Free size or color exchanges on all items within 30 days.',
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: '7-Day Return Guarantee',
      description: 'Pre-paid return shipping labels included in every box.',
    },
    {
      icon: <Headphones className="h-5 w-5 text-focal-accent stroke-[1.5]" />,
      title: '24/7 Dedicated Care',
      description: 'Real-time client support via instant chat, phone, or email.',
    },
  ];

  return (
    <section className="py-16 my-8" aria-label="Customer Trust Policies">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {policies.map((policy, index) => (
          <Card
            key={index}
            hoverable
            padding="md"
            className="flex flex-col items-center justify-center text-center gap-4 bg-surface-light border border-base-ink/10"
          >
            {/* Icon Wrapper */}
            <div className="p-3 bg-base-alabaster border border-base-ink/5 rounded-full" aria-hidden="true">
              {policy.icon}
            </div>
            
            {/* Text Copy */}
            <div className="flex flex-col gap-1.5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-base-ink">
                {policy.title}
              </h3>
              <p className="font-sans text-xs text-muted-ink leading-relaxed">
                {policy.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
