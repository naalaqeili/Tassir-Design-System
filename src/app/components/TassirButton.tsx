import { ReactNode, ButtonHTMLAttributes } from 'react';

interface TassirButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'ai';
  size?: 'sm' | 'md' | 'lg';
}

export function TassirButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}: TassirButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'glass-button',
    secondary: 'border border-[var(--tassir-glass-border)] glass-panel hover:shadow-tassir text-[var(--tassir-navy)]',
    accent: 'accent-button',
    ghost: 'hover:bg-[var(--tassir-section)] text-[var(--tassir-navy)]',
    ai: 'bg-[var(--tassir-purple)] text-white hover:bg-[#3800] shadow-sm',
  };
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-[0.9375rem]',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}