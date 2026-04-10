import React from 'react';
import Navbar from '@/components/Navbar';
import PricingCard from '@/components/PricingCard';

export default function PricingPage() {
  const plans = [
    {
      title: 'Starter',
      price: '$0',
      description: 'Perfect for side projects and hobbyists.',
      features: ['Up to 5 projects', 'Basic analytics', 'Community support'],
      buttonText: 'Get Started',
      isHighlighted: false,
    },
    {
      title: 'Professional',
      price: '$29',
      description: 'Best for scaling teams and startups.',
      features: [
        'Unlimited projects',
        'Advanced analytics',
        'Priority email support',
        'Custom domain support',
      ],
      buttonText: 'Buy Now',
      isHighlighted: true,
    },
    {
      title: 'Enterprise',
      price: 'Custom',
      description: 'Tailored solutions for large organizations.',
      features: ['Dedicated account manager', 'Custom integrations', 'SSO & Security'],
      buttonText: 'Contact Sales',
      isHighlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-24">
        {/* Header Section */}
        <div className="text-center mb-16 max-w-2xl">
          <h2 className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">
            Pricing
          </h2>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
            Simple, transparent pricing
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-medium">
            Choose the plan that&apos;s right for your business. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full mx-auto items-stretch">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </main>

      <footer className="py-12 text-center text-gray-400 text-sm font-medium">
        © 2026 SaaSFlow. All rights reserved.
      </footer>
    </div>
  );
}
