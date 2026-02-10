import React, { useState, useRef, useEffect } from 'react';
import { 
  Eye, EyeOff, X, Search, DollarSign, Phone, Mail, Link as LinkIcon, 
  Calendar, Clock, ChevronDown, Plus, Minus, Star, Upload, Image as ImageIcon,
  Check, AlertCircle, User, CheckCircle
} from 'lucide-react';

// 461. Text Input
export function TextInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required,
  disabled,
  className = ''
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none disabled:opacity-50"
        style={{
          background: 'white',
          border: `1px solid ${error ? 'var(--tassir-error)' : 'var(--tassir-glass-border)'}`,
          color: 'var(--tassir-navy)'
        }}
      />
      {(error || helperText) && (
        <p className="text-xs" style={{ color: error ? 'var(--tassir-error)' : 'var(--tassir-text-muted)' }}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}

// 462. Text Input (With Icon)
export function TextInputWithIcon({
  label,
  value,
  onChange,
  placeholder,
  icon,
  iconPosition = 'left',
  error,
  required,
  disabled
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon: React.ReactNode;
  iconPosition?: 'left' | 'right';
  error?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        {iconPosition === 'left' && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }}>
            {icon}
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full py-2.5 rounded-lg text-sm transition-all outline-none disabled:opacity-50"
          style={{
            paddingLeft: iconPosition === 'left' ? '2.5rem' : '1rem',
            paddingRight: iconPosition === 'right' ? '2.5rem' : '1rem',
            background: 'white',
            border: `1px solid ${error ? 'var(--tassir-error)' : 'var(--tassir-glass-border)'}`,
            color: 'var(--tassir-navy)'
          }}
        />
        {iconPosition === 'right' && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }}>
            {icon}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 463. Text Input (Clearable)
export function ClearableTextInput({
  label,
  value,
  onChange,
  placeholder,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 pr-10 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
            style={{ color: 'var(--tassir-text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// 464. Password Input
export function PasswordInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 pr-10 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: `1px solid ${error ? 'var(--tassir-error)' : 'var(--tassir-glass-border)'}`,
            color: 'var(--tassir-navy)'
          }}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
          style={{ color: 'var(--tassir-text-muted)' }}
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && (
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 465. Password Strength Meter
export function PasswordStrengthMeter({ password }: { password: string }) {
  const getStrength = (pwd: string): { score: number; label: string; color: string } => {
    if (!pwd) return { score: 0, label: 'No password', color: 'var(--tassir-text-muted)' };
    
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^a-zA-Z0-9]/.test(pwd)) score++;

    if (score <= 2) return { score: 20, label: 'Weak', color: 'var(--tassir-error)' };
    if (score === 3) return { score: 50, label: 'Fair', color: 'var(--tassir-warning)' };
    if (score === 4) return { score: 75, label: 'Good', color: 'var(--tassir-orange)' };
    return { score: 100, label: 'Strong', color: 'var(--tassir-success)' };
  };

  const strength = getStrength(password);

  return (
    <div className="space-y-2">
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${strength.score}%`, background: strength.color }}
        />
      </div>
      <p className="text-xs" style={{ color: strength.color }}>
        Password strength: {strength.label}
      </p>
    </div>
  );
}

// 466. Search Input
export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  onSearch
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onSearch?: () => void;
}) {
  return (
    <div className="relative">
      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
          style={{ color: 'var(--tassir-text-muted)' }}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// 467. Number Input
export function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      />
    </div>
  );
}

// 468. Currency Input
export function CurrencyInput({
  label,
  value,
  onChange,
  currency = 'USD',
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  currency?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          step="0.01"
          className="w-full pl-10 pr-16 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
          {currency}
        </span>
      </div>
    </div>
  );
}

// 469. Percentage Input
export function PercentageInput({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => {
            const val = parseFloat(e.target.value) || 0;
            onChange(Math.max(min, Math.min(max, val)));
          }}
          min={min}
          max={max}
          step="0.1"
          className="w-full px-4 pr-10 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
          %
        </span>
      </div>
    </div>
  );
}

// 470. Phone Number Input
export function PhoneNumberInput({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  const formatPhone = (input: string) => {
    const numbers = input.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="tel"
          value={value}
          onChange={(e) => onChange(formatPhone(e.target.value))}
          placeholder="(555) 123-4567"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 471. Email Input
export function EmailInput({
  label,
  value,
  onChange,
  error,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="email@example.com"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: `1px solid ${error ? 'var(--tassir-error)' : 'var(--tassir-glass-border)'}`,
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
      {error && (
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 472. URL Input
export function URLInput({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com"
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 473. Textarea
export function Textarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
  helperText,
  required,
  maxLength
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  error?: string;
  helperText?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none resize-none"
        style={{
          background: 'white',
          border: `1px solid ${error ? 'var(--tassir-error)' : 'var(--tassir-glass-border)'}`,
          color: 'var(--tassir-navy)'
        }}
      />
      <div className="flex items-center justify-between">
        {(error || helperText) && (
          <p className="text-xs" style={{ color: error ? 'var(--tassir-error)' : 'var(--tassir-text-muted)' }}>
            {error || helperText}
          </p>
        )}
        {maxLength && (
          <p className="text-xs ml-auto" style={{ color: 'var(--tassir-text-muted)' }}>
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

// 474. Auto-resizing Textarea
export function AutoResizingTextarea({
  label,
  value,
  onChange,
  placeholder,
  minRows = 3,
  maxRows = 10,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minRows?: number;
  maxRows?: number;
  required?: boolean;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const lineHeight = 24;
      const rows = Math.min(maxRows, Math.max(minRows, Math.floor(textareaRef.current.scrollHeight / lineHeight)));
      textareaRef.current.style.height = `${rows * lineHeight}px`;
    }
  }, [value, minRows, maxRows]);

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none resize-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)',
          minHeight: `${minRows * 24}px`
        }}
      />
    </div>
  );
}

// 475. Date Picker
export function DatePicker({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 476. Date Range Picker
export function DateRangePicker({
  label,
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  required
}: {
  label?: string;
  startDate: string;
  endDate: string;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
        <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>to</span>
        <div className="flex-1 relative">
          <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndChange(e.target.value)}
            min={startDate}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
      </div>
    </div>
  );
}

// 477. Time Picker
export function TimePicker({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Clock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="time"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 478. Date & Time Picker
export function DateTimePicker({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="datetime-local"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 479. Month Picker
export function MonthPicker({
  label,
  value,
  onChange,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
        <input
          type="month"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 480. Year Picker
export function YearPicker({
  label,
  value,
  onChange,
  min,
  max,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  required?: boolean;
}) {
  const currentYear = new Date().getFullYear();
  const minYear = min || currentYear - 100;
  const maxYear = max || currentYear + 10;
  
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none appearance-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
      </div>
    </div>
  );
}

// 481. Select Dropdown
export function SelectDropdown({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none appearance-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: value ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)'
          }}
        >
          <option value="">{placeholder}</option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--tassir-text-muted)' }} />
      </div>
    </div>
  );
}

// 482. Select Dropdown (Searchable)
export function SearchableSelectDropdown({
  label,
  value,
  onChange,
  options,
  placeholder = 'Search or select',
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const selectedOption = options.find(opt => opt.value === value);

  const filtered = options.filter(opt =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-2 relative">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none text-left flex items-center justify-between"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: selectedOption ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)'
          }}
        >
          <span>{selectedOption?.label || placeholder}</span>
          <ChevronDown className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
        </button>

        {isOpen && (
          <div
            className="absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg overflow-hidden z-50"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              maxHeight: '300px'
            }}
          >
            <div className="p-2 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full px-3 py-2 rounded text-sm outline-none"
                style={{
                  background: 'var(--tassir-section)',
                  color: 'var(--tassir-navy)'
                }}
              />
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: '250px' }}>
              {filtered.map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className="w-full px-4 py-2.5 text-sm text-left hover:bg-opacity-80 transition-colors"
                  style={{
                    background: value === option.value ? 'var(--tassir-section)' : 'transparent',
                    color: 'var(--tassir-navy)'
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 483. Multi-Select Dropdown
export function MultiSelectDropdown({
  label,
  values,
  onChange,
  options,
  placeholder = 'Select options',
  required
}: {
  label?: string;
  values: string[];
  onChange: (values: string[]) => void;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleValue = (value: string) => {
    if (values.includes(value)) {
      onChange(values.filter(v => v !== value));
    } else {
      onChange([...values, value]);
    }
  };

  const selectedLabels = options
    .filter(opt => values.includes(opt.value))
    .map(opt => opt.label)
    .join(', ');

  return (
    <div className="space-y-2 relative">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none text-left flex items-center justify-between"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: values.length > 0 ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)'
          }}
        >
          <span className="truncate">{selectedLabels || placeholder}</span>
          <ChevronDown className="w-4 h-4 flex-shrink-0 ml-2" style={{ color: 'var(--tassir-text-muted)' }} />
        </button>

        {isOpen && (
          <div
            className="absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg overflow-hidden z-50"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              maxHeight: '300px'
            }}
          >
            <div className="overflow-y-auto" style={{ maxHeight: '300px' }}>
              {options.map(option => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-opacity-80 transition-colors"
                  style={{
                    background: values.includes(option.value) ? 'var(--tassir-section)' : 'transparent',
                    color: 'var(--tassir-navy)'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={values.includes(option.value)}
                    onChange={() => toggleValue(option.value)}
                    className="w-4 h-4 rounded"
                    style={{ accentColor: 'var(--tassir-navy)' }}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 484. Async Select
export function AsyncSelect({
  label,
  value,
  onChange,
  loadOptions,
  placeholder = 'Search...',
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  loadOptions: (search: string) => Promise<Array<{ value: string; label: string }>>;
  placeholder?: string;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [options, setOptions] = useState<Array<{ value: string; label: string }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (search.length > 0) {
      setLoading(true);
      const timer = setTimeout(async () => {
        const results = await loadOptions(search);
        setOptions(results);
        setLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setOptions([]);
    }
  }, [search, loadOptions]);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="space-y-2 relative">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          value={isOpen ? search : selectedOption?.label || ''}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />

        {isOpen && (search.length > 0) && (
          <div
            className="absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg overflow-hidden z-50"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              maxHeight: '300px'
            }}
          >
            {loading ? (
              <div className="p-4 text-center text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                Loading...
              </div>
            ) : options.length > 0 ? (
              <div className="overflow-y-auto" style={{ maxHeight: '300px' }}>
                {options.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className="w-full px-4 py-2.5 text-sm text-left hover:bg-opacity-80 transition-colors"
                    style={{
                      background: value === option.value ? 'var(--tassir-section)' : 'transparent',
                      color: 'var(--tassir-navy)'
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                No results found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// 485. Autocomplete Input
export function AutocompleteInput({
  label,
  value,
  onChange,
  suggestions,
  placeholder,
  required
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
  placeholder?: string;
  required?: boolean;
}) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const filtered = suggestions.filter(s => s.toLowerCase().includes(value.toLowerCase()));

  return (
    <div className="space-y-2 relative">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />

        {showSuggestions && filtered.length > 0 && value && (
          <div
            className="absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg overflow-hidden z-50"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              maxHeight: '200px'
            }}
          >
            <div className="overflow-y-auto" style={{ maxHeight: '200px' }}>
              {filtered.slice(0, 5).map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    onChange(suggestion);
                    setShowSuggestions(false);
                  }}
                  className="w-full px-4 py-2.5 text-sm text-left hover:bg-opacity-80 transition-colors"
                  style={{
                    background: 'transparent',
                    color: 'var(--tassir-navy)'
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 486. Tag Input
export function TagInput({
  label,
  tags,
  onChange,
  placeholder = 'Type and press Enter',
  required
}: {
  label?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  required?: boolean;
}) {
  const [input, setInput] = useState('');

  const addTag = () => {
    if (input.trim() && !tags.includes(input.trim())) {
      onChange([...tags, input.trim()]);
      setInput('');
    }
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div
        className="flex flex-wrap gap-2 p-2 rounded-lg"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)'
        }}
      >
        {tags.map((tag, index) => (
          <div
            key={index}
            className="flex items-center gap-2 px-3 py-1 rounded-full text-sm"
            style={{
              background: 'var(--tassir-navy)',
              color: 'white'
            }}
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="hover:opacity-70 transition-opacity"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag();
            }
          }}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[120px] px-2 py-1 text-sm outline-none"
          style={{ color: 'var(--tassir-navy)' }}
        />
      </div>
    </div>
  );
}

// 487. Chip Input
export function ChipInput({
  label,
  chips,
  onChange,
  options,
  required
}: {
  label?: string;
  chips: string[];
  onChange: (chips: string[]) => void;
  options: Array<{ value: string; label: string }>;
  required?: boolean;
}) {
  const toggleChip = (value: string) => {
    if (chips.includes(value)) {
      onChange(chips.filter(c => c !== value));
    } else {
      onChange([...chips, value]);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <button
            key={option.value}
            type="button"
            onClick={() => toggleChip(option.value)}
            className="px-4 py-2 rounded-full text-sm transition-all"
            style={{
              background: chips.includes(option.value) ? 'var(--tassir-navy)' : 'white',
              border: `1px solid ${chips.includes(option.value) ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
              color: chips.includes(option.value) ? 'white' : 'var(--tassir-navy)'
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Continue to next file for remaining components...
