import { forwardRef, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from './ui/utils';

// Glass Input Component
interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'glass-input w-full px-4 py-3 rounded-lg border transition-all',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error 
            ? 'border-[var(--tassir-error)] focus:ring-[var(--tassir-error)] focus:border-[var(--tassir-error)]' 
            : '',
          className
        )}
        {...props}
      />
    );
  }
);

GlassInput.displayName = 'GlassInput';

// Glass Select Component
interface GlassSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const GlassSelect = forwardRef<HTMLSelectElement, GlassSelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          'glass-input w-full px-4 py-3 rounded-lg border transition-all appearance-none cursor-pointer',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error 
            ? 'border-[var(--tassir-error)] focus:ring-[var(--tassir-error)] focus:border-[var(--tassir-error)]' 
            : '',
          className
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%230F1D4A' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          backgroundSize: '20px',
          paddingRight: '44px',
        }}
        {...props}
      >
        {children}
      </select>
    );
  }
);

GlassSelect.displayName = 'GlassSelect';

// Glass Textarea Component
interface GlassTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const GlassTextarea = forwardRef<HTMLTextAreaElement, GlassTextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'glass-input w-full px-4 py-3 rounded-lg border transition-all resize-vertical',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error 
            ? 'border-[var(--tassir-error)] focus:ring-[var(--tassir-error)] focus:border-[var(--tassir-error)]' 
            : '',
          className
        )}
        {...props}
      />
    );
  }
);

GlassTextarea.displayName = 'GlassTextarea';