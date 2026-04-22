import React from 'react';

interface CoolButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
}

export const CoolButton = ({
  label,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
}: CoolButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-400 hover:-translate-y-0.5',
    secondary: 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:-translate-y-0.5',
    outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 hover:-translate-y-0.5',
    glass: 'bg-white/10 backdrop-blur-md border border-white/20 text-indigo-900 hover:bg-white/20 shadow-xl',
  };

  return (
    <button
      type="button"
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
