import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'large' | 'ai' | 'section';
  hover?: boolean;
}

export function GlassCard({ children, className = '', variant = 'default', hover = false }: GlassCardProps) {
  let variantClass = '';
  
  if (variant === 'large') {
    variantClass = 'glass-panel-lg';
  } else if (variant === 'ai') {
    variantClass = 'glass-card ai-feature';
  } else if (variant === 'section') {
    variantClass = 'glass-section';
  } else {
    variantClass = hover ? 'glass-card-hover' : 'glass-card';
  }
  
  return (
    <div className={`${variantClass} rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
}