import React from 'react';

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  isHighlighted?: boolean;
}

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-emerald-500 shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  description,
  features,
  buttonText,
  isHighlighted = false,
}) => {
  return (
    <div
      className={`relative flex flex-col p-8 bg-white rounded-3xl border ${
        isHighlighted
          ? 'border-indigo-600 shadow-xl scale-105 z-10'
          : 'border-gray-100 shadow-sm'
      } transition-all duration-300 hover:shadow-lg`}
    >
      <div className="mb-8">
        <h3 className={`text-lg font-bold mb-2 ${isHighlighted ? 'text-indigo-600' : 'text-gray-900'}`}>
          {title}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-gray-900">{price}</span>
        </div>
        <p className="mt-4 text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-gray-600 text-sm font-medium">
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 px-6 rounded-xl font-bold text-sm transition-all ${
          isHighlighted
            ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
            : 'bg-white text-indigo-600 border border-indigo-100 hover:bg-indigo-50'
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default PricingCard;
