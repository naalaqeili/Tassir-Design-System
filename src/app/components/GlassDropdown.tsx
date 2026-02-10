import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from './ui/utils';

export interface DropdownOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
}

interface GlassDropdownProps {
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void; // Changed to accept value directly
  placeholder?: string;
  label?: string;
  className?: string;
  error?: boolean;
  disabled?: boolean;
}

export function GlassDropdown({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  label,
  className,
  error,
  disabled,
}: GlassDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    if (onChange) {
      onChange(optionValue);
    }
    setIsOpen(false);
  };

  return (
    <div className={cn('relative', className)} ref={dropdownRef}>
      {label && (
        <label 
          className="block text-sm mb-2"
          style={{ color: 'var(--tassir-text-secondary)' }}
        >
          {label}
        </label>
      )}
      
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'w-full px-4 py-3 rounded-xl border transition-all flex items-center justify-between',
          'focus:outline-none focus:ring-2',
          disabled && 'opacity-50 cursor-not-allowed',
          isOpen 
            ? 'ring-2 ring-[var(--tassir-navy)] border-[var(--tassir-navy)]'
            : error 
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
              : 'border-[var(--tassir-glass-border)] focus:ring-[var(--tassir-navy)] focus:border-[var(--tassir-navy)]',
        )}
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(8px)',
          color: selectedOption ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)',
        }}
      >
        <div className="flex items-center gap-3">
          {selectedOption?.icon && (
            <span style={{ color: 'var(--tassir-text-muted)' }}>
              {selectedOption.icon}
            </span>
          )}
          <span>{selectedOption?.label || placeholder}</span>
        </div>
        <ChevronDown 
          className={cn(
            'w-5 h-5 transition-transform',
            isOpen && 'rotate-180'
          )} 
          style={{ color: 'var(--tassir-navy)' }}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute z-50 w-full mt-2 py-2 rounded-xl shadow-lg border animate-in fade-in zoom-in-95 origin-top"
          style={{
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--tassir-glass-border)',
            maxHeight: '320px',
            overflowY: 'auto',
          }}
        >
          {options.map((option, index) => (
            <div key={option.value}>
              {option.divider && index > 0 && (
                <div 
                  className="my-1 h-px"
                  style={{ background: 'var(--tassir-glass-border)' }}
                />
              )}
              <button
                type="button"
                onClick={() => !option.disabled && handleSelect(option.value)}
                disabled={option.disabled}
                className={cn(
                  'w-full px-4 py-2.5 flex items-center gap-3 transition-colors text-left',
                  option.disabled 
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-[var(--tassir-section)] cursor-pointer',
                  value === option.value && 'bg-[var(--tassir-section)]'
                )}
              >
                {option.icon && (
                  <span 
                    className="flex-shrink-0"
                    style={{ 
                      color: value === option.value 
                        ? 'var(--tassir-navy)' 
                        : 'var(--tassir-text-muted)' 
                    }}
                  >
                    {option.icon}
                  </span>
                )}
                <span 
                  className="flex-1"
                  style={{ 
                    color: value === option.value 
                      ? 'var(--tassir-navy)' 
                      : 'var(--tassir-text-secondary)' 
                  }}
                >
                  {option.label}
                </span>
                {value === option.value && (
                  <Check className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--tassir-navy)' }} />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}