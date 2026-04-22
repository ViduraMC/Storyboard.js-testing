import React from 'react';
import { CoolButton } from './CoolButton';

interface PriceCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  onSelect?: () => void;
}

export const PriceCard = ({
  title,
  price,
  description,
  features,
  isPopular = false,
  onSelect,
}: PriceCardProps) => {
  return (
    <div className={`relative flex flex-col p-8 rounded-3xl transition-all duration-500 border ${
      isPopular 
        ? 'bg-slate-900 border-indigo-500 shadow-2xl scale-105 z-10' 
        : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-xl'
    }`}>
      {isPopular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
          Most Popular
        </span>
      )}

      <div className="mb-8">
        <h3 className={`text-xl font-bold mb-2 ${isPopular ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h3>
        <p className={`text-sm ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
          {description}
        </p>
      </div>

      <div className="mb-8 flex items-baseline gap-1">
        <span className={`text-4xl font-extrabold ${isPopular ? 'text-white' : 'text-slate-900'}`}>
          {price}
        </span>
        <span className={isPopular ? 'text-slate-400' : 'text-slate-500'}>/month</span>
      </div>

      <ul className="mb-8 space-y-4 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <svg 
              className={`w-5 h-5 flex-shrink-0 ${isPopular ? 'text-indigo-400' : 'text-indigo-500'}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span className={`text-sm ${isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <CoolButton 
        label="Choose Plan" 
        variant={isPopular ? 'primary' : 'outline'} 
        size="md"
        onClick={onSelect}
      />
    </div>
  );
};
