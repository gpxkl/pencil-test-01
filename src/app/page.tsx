import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <span className="text-xl font-bold text-slate-900 tracking-tight">SaaSFlow</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Product</a>
        <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Solutions</a>
        <a href="#" className="text-sm font-medium text-indigo-600 transition-colors">Pricing</a>
        <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Resources</a>
      </div>
      <div>
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm">
          Get Started
        </button>
      </div>
    </nav>
  );
};

const PricingCard = ({ 
  title, 
  price, 
  description, 
  features, 
  buttonText, 
  isPopular = false,
  isEnterprise = false 
}: { 
  title: string; 
  price: string; 
  description: string; 
  features: string[]; 
  buttonText: string; 
  isPopular?: boolean;
  isEnterprise?: boolean;
}) => {
  return (
    <div className={`relative flex flex-col p-8 bg-white rounded-2xl transition-all duration-300 ${isPopular ? 'border-2 border-indigo-500 shadow-xl scale-105 z-10' : 'border border-slate-200 hover:border-indigo-200 hover:shadow-lg'}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-100">
          Most Popular
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold text-slate-900">{price}</span>
          {!isEnterprise && <span className="text-slate-500 font-medium">/mo</span>}
        </div>
        <p className="mt-4 text-slate-500 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      <div className="space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <svg
              className="mt-1 flex-shrink-0 w-4 h-4 text-emerald-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-sm text-slate-600">{feature}</span>
          </div>
        ))}
      </div>

      <button className={`w-full py-3 px-4 rounded-xl font-bold transition-all ${isPopular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50'}`}>
        {buttonText}
      </button>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  return (
    <div className="space-y-2">
      <h4 className="text-lg font-bold text-slate-900">{question}</h4>
      <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">
        {answer}
      </p>
    </div>
  );
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="py-20 px-6 text-center">
          <span className="text-indigo-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 block">
            Pricing Plans
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
            Ready to scale your business?
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Choose the perfect plan for your team&apos;s needs. No hidden fees.
          </p>
        </section>

        {/* Pricing Cards Section */}
        <section className="max-w-7xl mx-auto px-6 mb-32">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            <PricingCard
              title="Basic"
              price="$0"
              description="Perfect for side projects and individual hobbyists."
              features={["Up to 5 projects", "1GB Storage"]}
              buttonText="Get Started"
            />
            <PricingCard
              title="Pro Professional"
              price="$49"
              isPopular={true}
              description="Everything in Basic, plus advanced collaboration features."
              features={["Unlimited projects", "100GB Storage", "Custom Analytics"]}
              buttonText="Get Started"
            />
            <PricingCard
              title="Enterprise"
              price="Custom"
              isEnterprise={true}
              description="Dedicated support and infrastructure for your large-scale team."
              features={["Unlimited everything", "SLA & SSO", "24/7 Priority Support"]}
              buttonText="Contact Sales"
            />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto px-6 mb-32">
          <h2 className="text-3xl font-black text-slate-900 mb-12 text-center">
            Frequently asked questions
          </h2>
          <div className="space-y-12">
            <FAQItem 
              question="Is there a free trial available?" 
              answer="Yes, you can try any plan for free for 14 days. No credit card required." 
            />
            <FAQItem 
              question="Can I change plans later?" 
              answer="Absolutely. You can upgrade or downgrade your plan at any time from your account settings." 
            />
            <FAQItem 
              question="What is your refund policy?" 
              answer="If you&apos;re not satisfied, we offer a 30-day money-back guarantee for all our paid plans." 
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-indigo-600">About</a>
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
          <div className="text-center text-slate-400 text-xs">
            © 2024 SaaSFlow Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
