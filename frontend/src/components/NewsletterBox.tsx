import React from 'react';
import SectionHeader from './ui/SectionHeader';
import Input from './ui/Input';
import Button from './ui/Button';

export default function NewsletterBox() {
  const onSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Implementation placeholder for email subscriptions
  };

  return (
    <section className="py-16 my-8 text-center" aria-labelledby="newsletter-heading">
      {/* Title */}
      <div className="mb-8">
        <SectionHeader
          id="newsletter-heading"
          title="Subscribe & Get 20% Off"
          subtitle="Sign up today and get 20% off — plus exclusive access to new drops and offers."
          aligned="center"
        />
      </div>

      {/* Subscription Input Form */}
      <form 
        onSubmit={onSubmitHandler} 
        className="w-full max-w-lg mx-auto flex flex-col sm:flex-row gap-3 items-stretch justify-center px-4"
      >
        <Input 
          type="email" 
          placeholder="Enter your email address" 
          required 
          className="flex-1 rounded-sm bg-base-alabaster border border-base-ink/10 focus-visible:ring-focal-accent"
          aria-label="Email address for subscription"
        />
        
        <Button 
          type="submit" 
          variant="primary" 
          size="md"
          className="shrink-0 rounded-sm font-semibold"
        >
          Subscribe
        </Button>
      </form>
    </section>
  );
}
