import React, { useState } from 'react';
import { Check, Star, Upload, Image as ImageIcon, User, AlertCircle } from 'lucide-react';

// 488. Checkbox
export function Checkbox({
  label,
  checked,
  onChange,
  disabled,
  error
}: {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-3 cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            className="w-5 h-5 rounded cursor-pointer disabled:opacity-50"
            style={{ accentColor: 'var(--tassir-navy)' }}
          />
        </div>
        {label && (
          <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
            {label}
          </span>
        )}
      </label>
      {error && (
        <p className="text-xs ml-8" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 489. Checkbox Group
export function CheckboxGroup({
  label,
  options,
  values,
  onChange,
  required,
  error
}: {
  label?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  values: string[];
  onChange: (values: string[]) => void;
  required?: boolean;
  error?: string;
}) {
  const toggleValue = (value: string) => {
    if (values.includes(value)) {
      onChange(values.filter(v => v !== value));
    } else {
      onChange([...values, value]);
    }
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="space-y-2">
        {options.map(option => (
          <label key={option.value} className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={values.includes(option.value)}
              onChange={() => toggleValue(option.value)}
              disabled={option.disabled}
              className="w-5 h-5 rounded cursor-pointer disabled:opacity-50"
              style={{ accentColor: 'var(--tassir-navy)' }}
            />
            <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              {option.label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 490. Radio Button
export function RadioButton({
  label,
  checked,
  onChange,
  disabled
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-5 h-5 cursor-pointer disabled:opacity-50"
        style={{ accentColor: 'var(--tassir-navy)' }}
      />
      <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
        {label}
      </span>
    </label>
  );
}

// 491. Radio Button Group
export function RadioButtonGroup({
  label,
  options,
  value,
  onChange,
  required,
  error,
  layout = 'vertical'
}: {
  label?: string;
  options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  layout?: 'vertical' | 'horizontal';
}) {
  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className={`${layout === 'horizontal' ? 'flex flex-wrap gap-6' : 'space-y-2'}`}>
        {options.map(option => (
          <label key={option.value} className="flex items-start gap-3 cursor-pointer">
            <input
              type="radio"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              disabled={option.disabled}
              className="w-5 h-5 mt-0.5 cursor-pointer disabled:opacity-50"
              style={{ accentColor: 'var(--tassir-navy)' }}
            />
            <div>
              <span className="text-sm block" style={{ color: 'var(--tassir-navy)' }}>
                {option.label}
              </span>
              {option.description && (
                <span className="text-xs block mt-0.5" style={{ color: 'var(--tassir-text-muted)' }}>
                  {option.description}
                </span>
              )}
            </div>
          </label>
        ))}
      </div>
      {error && (
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {error}
        </p>
      )}
    </div>
  );
}

// 492. Toggle Switch
export function ToggleSwitch({
  label,
  checked,
  onChange,
  disabled,
  description
}: {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        {label && (
          <label className="block text-sm mb-0.5" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {label}
          </label>
        )}
        {description && (
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
        disabled={disabled}
        className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:opacity-50"
        style={{
          background: checked ? 'var(--tassir-navy)' : 'var(--tassir-section)'
        }}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

// 493. Toggle Group
export function ToggleGroup({
  label,
  options,
  value,
  onChange,
  required
}: {
  label?: string;
  options: Array<{ value: string; label: string; icon?: React.ReactNode }>;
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
      <div className="inline-flex rounded-lg p-1" style={{ background: 'var(--tassir-section)' }}>
        {options.map(option => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className="flex items-center gap-2 px-4 py-2 rounded text-sm transition-all"
            style={{
              background: value === option.value ? 'white' : 'transparent',
              color: value === option.value ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
              fontWeight: value === option.value ? 500 : 400
            }}
          >
            {option.icon}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// 494. Slider
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {label && (
          <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
          </label>
        )}
        {showValue && (
          <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {value}
          </span>
        )}
      </div>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, var(--tassir-navy) 0%, var(--tassir-navy) ${((value - min) / (max - min)) * 100}%, var(--tassir-section) ${((value - min) / (max - min)) * 100}%, var(--tassir-section) 100%)`,
          accentColor: 'var(--tassir-navy)'
        }}
      />
      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

// 495. Range Slider
export function RangeSlider({
  label,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
  min = 0,
  max = 100,
  step = 1,
  required
}: {
  label?: string;
  minValue: number;
  maxValue: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        {label && (
          <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
          </label>
        )}
        <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {minValue} - {maxValue}
        </span>
      </div>
      <div className="space-y-2">
        <input
          type="range"
          value={minValue}
          onChange={(e) => onMinChange(Math.min(parseFloat(e.target.value), maxValue - step))}
          min={min}
          max={max}
          step={step}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer"
          style={{ accentColor: 'var(--tassir-navy)' }}
        />
        <input
          type="range"
          value={maxValue}
          onChange={(e) => onMaxChange(Math.max(parseFloat(e.target.value), minValue + step))}
          min={min}
          max={max}
          step={step}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer"
          style={{ accentColor: 'var(--tassir-orange)' }}
        />
      </div>
      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

// 496. Stepper Input
export function StepperInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
}) {
  const increment = () => {
    const newValue = value + step;
    if (max === undefined || newValue <= max) {
      onChange(newValue);
    }
  };

  const decrement = () => {
    const newValue = value - step;
    if (min === undefined || newValue >= min) {
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decrement}
          disabled={min !== undefined && value <= min}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all disabled:opacity-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          <span className="text-lg">−</span>
        </button>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          min={min}
          max={max}
          step={step}
          className="flex-1 text-center px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        <button
          type="button"
          onClick={increment}
          disabled={max !== undefined && value >= max}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all disabled:opacity-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          <span className="text-lg">+</span>
        </button>
      </div>
    </div>
  );
}

// 497. Rating Input
export function RatingInput({
  label,
  value,
  onChange,
  max = 5,
  required
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  max?: number;
  required?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-1">
        {Array.from({ length: max }, (_, i) => i + 1).map(rating => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            onMouseEnter={() => setHover(rating)}
            onMouseLeave={() => setHover(null)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className="w-6 h-6"
              fill={(hover !== null ? hover : value) >= rating ? 'var(--tassir-orange)' : 'none'}
              style={{
                color: (hover !== null ? hover : value) >= rating ? 'var(--tassir-orange)' : 'var(--tassir-section)'
              }}
            />
          </button>
        ))}
        {value > 0 && (
          <span className="ml-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {value} / {max}
          </span>
        )}
      </div>
    </div>
  );
}

// 498. Emoji Picker
export function EmojiPicker({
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
  const emojis = ['😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶'];

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="grid grid-cols-10 gap-2 p-4 rounded-lg" style={{ background: 'white', border: '1px solid var(--tassir-glass-border)' }}>
        {emojis.map(emoji => (
          <button
            key={emoji}
            type="button"
            onClick={() => onChange(emoji)}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-opacity-80 transition-all text-xl"
            style={{
              background: value === emoji ? 'var(--tassir-section)' : 'transparent'
            }}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}

// 499. Color Picker
export function ColorPicker({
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
  const presetColors = [
    '#0F1D4A', '#FF8329', '#4200A6', '#10B981', '#F59E0B', 
    '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#6366F1'
  ];

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-12 h-12 rounded cursor-pointer"
            style={{ border: '2px solid var(--tassir-glass-border)' }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#000000"
            className="flex-1 px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {presetColors.map(color => (
            <button
              key={color}
              type="button"
              onClick={() => onChange(color)}
              className="w-8 h-8 rounded transition-transform hover:scale-110"
              style={{
                background: color,
                border: `2px solid ${value === color ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// 500. Icon Picker
export function IconPicker({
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
  const icons = [
    { name: 'Check', component: Check },
    { name: 'Star', component: Star },
    { name: 'Upload', component: Upload },
    { name: 'AlertCircle', component: AlertCircle },
    { name: 'User', component: User }
  ];

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="grid grid-cols-8 gap-2 p-4 rounded-lg" style={{ background: 'white', border: '1px solid var(--tassir-glass-border)' }}>
        {icons.map(icon => {
          const Icon = icon.component;
          return (
            <button
              key={icon.name}
              type="button"
              onClick={() => onChange(icon.name)}
              className="w-10 h-10 flex items-center justify-center rounded transition-all"
              style={{
                background: value === icon.name ? 'var(--tassir-navy)' : 'transparent',
                color: value === icon.name ? 'white' : 'var(--tassir-navy)'
              }}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 501. File Upload (Button)
export function FileUploadButton({
  label,
  onChange,
  accept,
  required
}: {
  label?: string;
  onChange: (file: File | null) => void;
  accept?: string;
  required?: boolean;
}) {
  const [fileName, setFileName] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFileName(file?.name || '');
    onChange(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-3">
        <label
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm cursor-pointer transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          <Upload className="w-4 h-4" />
          Choose File
          <input
            type="file"
            onChange={handleChange}
            accept={accept}
            className="hidden"
          />
        </label>
        {fileName && (
          <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {fileName}
          </span>
        )}
      </div>
    </div>
  );
}

// 502. File Upload (Drag & Drop)
export function FileUploadDragDrop({
  label,
  onChange,
  accept,
  required
}: {
  label?: string;
  onChange: (file: File | null) => void;
  accept?: string;
  required?: boolean;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>('');

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      onChange(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFileName(file?.name || '');
    onChange(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className="relative rounded-lg p-8 text-center transition-all cursor-pointer"
        style={{
          background: isDragging ? 'var(--tassir-section)' : 'white',
          border: `2px dashed ${isDragging ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`
        }}
      >
        <input
          type="file"
          onChange={handleChange}
          accept={accept}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <Upload className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--tassir-text-muted)' }} />
        {fileName ? (
          <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
            {fileName}
          </p>
        ) : (
          <>
            <p className="text-sm mb-1" style={{ color: 'var(--tassir-navy)' }}>
              Drag and drop your file here, or click to browse
            </p>
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {accept ? `Accepted formats: ${accept}` : 'All file types accepted'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// 503. Multi-file Upload
export function MultiFileUpload({
  label,
  files,
  onChange,
  accept,
  maxFiles = 10,
  required
}: {
  label?: string;
  files: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  required?: boolean;
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const newFiles = Array.from(e.dataTransfer.files).slice(0, maxFiles - files.length);
    onChange([...files, ...newFiles]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []).slice(0, maxFiles - files.length);
    onChange([...files, ...newFiles]);
  };

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className="relative rounded-lg p-6 text-center transition-all cursor-pointer"
        style={{
          background: isDragging ? 'var(--tassir-section)' : 'white',
          border: `2px dashed ${isDragging ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`
        }}
      >
        <input
          type="file"
          onChange={handleChange}
          accept={accept}
          multiple
          disabled={files.length >= maxFiles}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <Upload className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--tassir-text-muted)' }} />
        <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          Drop files here or click to upload
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
          {files.length} / {maxFiles} files
        </p>
      </div>
      
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg"
              style={{ background: 'var(--tassir-section)' }}
            >
              <span className="text-sm truncate" style={{ color: 'var(--tassir-navy)' }}>
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="text-xs px-2 py-1 rounded transition-colors"
                style={{ color: 'var(--tassir-error)' }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Continue in next file...
