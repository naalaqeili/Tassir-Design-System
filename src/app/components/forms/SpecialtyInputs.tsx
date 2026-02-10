import React, { useState, useRef } from 'react';
import { Image as ImageIcon, User, Check, X, AlertCircle, CheckCircle } from 'lucide-react';

// 504. File Preview
export function FilePreview({ file, onRemove }: { file: File; onRemove?: () => void }) {
  const [preview, setPreview] = useState<string>('');

  React.useEffect(() => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, [file]);

  return (
    <div className="relative p-4 rounded-lg" style={{ background: 'var(--tassir-section)', border: '1px solid var(--tassir-glass-border)' }}>
      {preview ? (
        <img src={preview} alt={file.name} className="w-full h-32 object-cover rounded mb-2" />
      ) : (
        <div className="w-full h-32 flex items-center justify-center mb-2 rounded" style={{ background: 'white' }}>
          <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {file.type.split('/')[1].toUpperCase()}
          </span>
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm truncate" style={{ color: 'var(--tassir-navy)' }}>
            {file.name}
          </p>
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-xs px-2 py-1 rounded transition-colors"
            style={{ color: 'var(--tassir-error)' }}
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

// 505. File Validation Message
export function FileValidationMessage({
  type,
  message
}: {
  type: 'error' | 'success' | 'warning';
  message: string;
}) {
  const styles = {
    error: { color: 'var(--tassir-error)', Icon: AlertCircle },
    success: { color: 'var(--tassir-success)', Icon: CheckCircle },
    warning: { color: 'var(--tassir-warning)', Icon: AlertCircle }
  };

  const { color, Icon } = styles[type];

  return (
    <div className="flex items-start gap-2 p-3 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
      <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
      <p className="text-sm" style={{ color }}>
        {message}
      </p>
    </div>
  );
}

// 506. Image Upload
export function ImageUpload({
  label,
  image,
  onChange,
  required
}: {
  label?: string;
  image: File | null;
  onChange: (file: File | null) => void;
  required?: boolean;
}) {
  const [preview, setPreview] = useState<string>('');

  React.useEffect(() => {
    if (image) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(image);
    } else {
      setPreview('');
    }
  }, [image]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onChange(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="relative">
        <label
          className="block w-full h-48 rounded-lg cursor-pointer overflow-hidden transition-all"
          style={{ border: '2px dashed var(--tassir-glass-border)' }}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
          {preview ? (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: 'white' }}>
              <ImageIcon className="w-8 h-8 mb-2" style={{ color: 'var(--tassir-text-muted)' }} />
              <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Click to upload image
              </p>
            </div>
          )}
        </label>
        {image && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(0,0,0,0.5)', color: 'white' }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// 507. Avatar Upload
export function AvatarUpload({
  label,
  avatar,
  onChange,
  required
}: {
  label?: string;
  avatar: File | null;
  onChange: (file: File | null) => void;
  required?: boolean;
}) {
  const [preview, setPreview] = useState<string>('');

  React.useEffect(() => {
    if (avatar) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(avatar);
    } else {
      setPreview('');
    }
  }, [avatar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onChange(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-4">
        <div className="relative">
          <label
            className="block w-24 h-24 rounded-full cursor-pointer overflow-hidden transition-all"
            style={{ border: '2px solid var(--tassir-glass-border)' }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />
            {preview ? (
              <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ background: 'var(--tassir-section)' }}>
                <User className="w-8 h-8" style={{ color: 'var(--tassir-text-muted)' }} />
              </div>
            )}
          </label>
          {avatar && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center transition-all"
              style={{ background: 'var(--tassir-error)', color: 'white' }}
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
        <div>
          <p className="text-sm mb-1" style={{ color: 'var(--tassir-navy)' }}>
            Upload your avatar
          </p>
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            JPG, PNG or GIF. Max size 2MB
          </p>
        </div>
      </div>
    </div>
  );
}

// 508. Signature Input
export function SignatureInput({
  label,
  signature,
  onChange,
  required
}: {
  label?: string;
  signature: string;
  onChange: (signature: string) => void;
  required?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.strokeStyle = '#0F1D4A';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    const canvas = canvasRef.current;
    if (canvas) {
      onChange(canvas.toDataURL());
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onChange('');
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="space-y-2">
        <canvas
          ref={canvasRef}
          width={400}
          height={150}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="w-full rounded-lg cursor-crosshair"
          style={{ 
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        />
        <button
          type="button"
          onClick={clear}
          className="px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-section)',
            color: 'var(--tassir-navy)'
          }}
        >
          Clear Signature
        </button>
      </div>
    </div>
  );
}

// 509. OTP / Code Input
export function OTPInput({
  label,
  length = 6,
  value,
  onChange,
  required
}: {
  label?: string;
  length?: number;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, val: string) => {
    if (val.length > 1) return;

    const newValue = value.split('');
    newValue[index] = val;
    onChange(newValue.join(''));

    // Move to next input
    if (val && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    onChange(pastedData);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
        </label>
      )}
      <div className="flex items-center gap-2">
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="text"
            maxLength={1}
            value={value[i] || ''}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className="w-12 h-12 text-center text-lg rounded-lg transition-all outline-none"
            style={{
              background: 'white',
              border: `2px solid ${value[i] ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
              color: 'var(--tassir-navy)',
              fontWeight: 600
            }}
          />
        ))}
      </div>
    </div>
  );
}

// 510. PIN Input
export function PINInput({
  label,
  length = 4,
  value,
  onChange,
  required
}: {
  label?: string;
  length?: number;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    if (val.length > 1) return;

    const newValue = value.split('');
    newValue[index] = val;
    onChange(newValue.join(''));

    if (val && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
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
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="password"
            inputMode="numeric"
            maxLength={1}
            value={value[i] || ''}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="w-14 h-14 text-center text-2xl rounded-lg transition-all outline-none"
            style={{
              background: 'white',
              border: `2px solid ${value[i] ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
              color: 'var(--tassir-navy)',
              fontWeight: 700
            }}
          />
        ))}
      </div>
    </div>
  );
}

// 511. Captcha
export function Captcha({
  onVerify
}: {
  onVerify: (verified: boolean) => void;
}) {
  const [code, setCode] = useState('');
  const [input, setInput] = useState('');
  const [verified, setVerified] = useState(false);

  React.useEffect(() => {
    generateCode();
  }, []);

  const generateCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let newCode = '';
    for (let i = 0; i < 6; i++) {
      newCode += chars[Math.floor(Math.random() * chars.length)];
    }
    setCode(newCode);
    setInput('');
    setVerified(false);
  };

  const verify = () => {
    const isVerified = input.toLowerCase() === code.toLowerCase();
    setVerified(isVerified);
    onVerify(isVerified);
  };

  return (
    <div className="space-y-3">
      <div
        className="flex items-center justify-center h-16 rounded-lg select-none"
        style={{
          background: 'var(--tassir-section)',
          border: '1px solid var(--tassir-glass-border)',
          fontFamily: 'monospace',
          fontSize: '24px',
          letterSpacing: '8px',
          fontWeight: 700,
          color: 'var(--tassir-navy)'
        }}
      >
        {code}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter code"
          className="flex-1 px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        <button
          type="button"
          onClick={verify}
          className="px-4 py-2.5 rounded-lg text-sm transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          Verify
        </button>
        <button
          type="button"
          onClick={generateCode}
          className="px-4 py-2.5 rounded-lg text-sm transition-all"
          style={{
            background: 'var(--tassir-section)',
            color: 'var(--tassir-navy)'
          }}
        >
          Refresh
        </button>
      </div>
      {verified && (
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--tassir-success)' }}>
          <CheckCircle className="w-4 h-4" />
          Verified successfully
        </div>
      )}
    </div>
  );
}

// 512. reCAPTCHA
export function ReCAPTCHA({
  onVerify
}: {
  onVerify: (verified: boolean) => void;
}) {
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    // Simulate verification delay
    setTimeout(() => {
      setChecked(true);
      onVerify(true);
    }, 500);
  };

  return (
    <div
      className="flex items-center gap-3 p-4 rounded-lg"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <button
        type="button"
        onClick={handleCheck}
        disabled={checked}
        className="w-6 h-6 rounded flex items-center justify-center transition-all disabled:opacity-100"
        style={{
          background: checked ? 'var(--tassir-success)' : 'white',
          border: `2px solid ${checked ? 'var(--tassir-success)' : 'var(--tassir-glass-border)'}`
        }}
      >
        {checked && <Check className="w-4 h-4 text-white" />}
      </button>
      <div className="flex-1">
        <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          I'm not a robot
        </p>
      </div>
      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        <p>reCAPTCHA</p>
        <p className="text-[10px]">Privacy - Terms</p>
      </div>
    </div>
  );
}

// 513. Consent Checkbox
export function ConsentCheckbox({
  checked,
  onChange,
  label,
  required
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        className="w-5 h-5 mt-0.5 rounded cursor-pointer"
        style={{ accentColor: 'var(--tassir-navy)' }}
      />
      <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
        {label}
        {required && <span style={{ color: 'var(--tassir-error)' }}> *</span>}
      </span>
    </label>
  );
}

// 514. Terms Acceptance
export function TermsAcceptance({
  checked,
  onChange,
  termsUrl,
  privacyUrl,
  required
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  termsUrl?: string;
  privacyUrl?: string;
  required?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        className="w-5 h-5 mt-0.5 rounded cursor-pointer"
        style={{ accentColor: 'var(--tassir-navy)' }}
      />
      <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
        I agree to the{' '}
        <a
          href={termsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: 'var(--tassir-orange)' }}
        >
          Terms of Service
        </a>
        {' '}and{' '}
        <a
          href={privacyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: 'var(--tassir-orange)' }}
        >
          Privacy Policy
        </a>
        {required && <span style={{ color: 'var(--tassir-error)' }}> *</span>}
      </span>
    </label>
  );
}

// 515. Agreement Switch
export function AgreementSwitch({
  checked,
  onChange,
  title,
  description,
  required
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  title: string;
  description?: string;
  required?: boolean;
}) {
  return (
    <div
      className="flex items-start justify-between gap-4 p-4 rounded-lg"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <div className="flex-1">
        <p className="text-sm mb-0.5" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {title}
          {required && <span style={{ color: 'var(--tassir-error)' }}> *</span>}
        </p>
        {description && (
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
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

// 516. Hidden Input
export function HiddenInput({
  name,
  value
}: {
  name: string;
  value: string;
}) {
  return <input type="hidden" name={name} value={value} />;
}

// 517. Read-only Input
export function ReadOnlyInput({
  label,
  value
}: {
  label?: string;
  value: string;
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label}
        </label>
      )}
      <div
        className="px-4 py-2.5 rounded-lg text-sm"
        style={{
          background: 'var(--tassir-section)',
          color: 'var(--tassir-text-secondary)',
          border: '1px solid var(--tassir-glass-border)'
        }}
      >
        {value}
      </div>
    </div>
  );
}

// 518. Disabled Input
export function DisabledInput({
  label,
  value
}: {
  label?: string;
  value: string;
}) {
  return (
    <div className="space-y-2 opacity-60">
      {label && (
        <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {label}
        </label>
      )}
      <input
        type="text"
        value={value}
        disabled
        className="w-full px-4 py-2.5 rounded-lg text-sm"
        style={{
          background: 'var(--tassir-section)',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-text-secondary)'
        }}
      />
    </div>
  );
}

// 519. Input Skeleton
export function InputSkeleton() {
  return (
    <div className="space-y-2 animate-pulse">
      <div className="h-4 w-24 rounded" style={{ background: 'var(--tassir-section)' }} />
      <div className="h-10 w-full rounded-lg" style={{ background: 'var(--tassir-section)' }} />
    </div>
  );
}

// 520. Input Placeholder
export function InputPlaceholder({ text }: { text: string }) {
  return (
    <div
      className="px-4 py-2.5 rounded-lg text-sm"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        color: 'var(--tassir-text-muted)'
      }}
    >
      {text}
    </div>
  );
}
