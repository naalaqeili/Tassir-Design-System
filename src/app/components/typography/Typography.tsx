import React from 'react';
import { Info, AlertTriangle, CheckCircle2, XCircle, Sparkles, TrendingUp, AlertCircle } from 'lucide-react';

// Heading Components (261-269)
export function H1({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 className={`text-3xl mb-4 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </h1>
  );
}

export function H2({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-2xl mb-3 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </h2>
  );
}

export function H3({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`text-xl mb-2 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
      {children}
    </h3>
  );
}

export function H4({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h4 className={`text-lg mb-2 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
      {children}
    </h4>
  );
}

export function H5({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h5 className={`text-base mb-2 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
      {children}
    </h5>
  );
}

// Title Components (270-273)
export function PageTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 className={`text-4xl mb-2 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </h1>
  );
}

export function SectionTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-2xl mb-4 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </h2>
  );
}

export function SubsectionTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`text-lg mb-3 ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
      {children}
    </h3>
  );
}

export function InlineHeading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-sm ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </span>
  );
}

// Overline Text (274)
export function OverlineText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`text-xs uppercase tracking-wider mb-2 ${className}`}
      style={{ color: 'var(--tassir-text-muted)', fontWeight: 600, letterSpacing: '0.1em' }}
    >
      {children}
    </div>
  );
}

// Body Text Components (275-276)
export function BodyText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-base leading-relaxed ${className}`} style={{ color: 'var(--tassir-text-primary)' }}>
      {children}
    </p>
  );
}

export function BodyTextSecondary({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-base leading-relaxed ${className}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </p>
  );
}

// Small Text Components (277-280)
export function CaptionText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm ${className}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </p>
  );
}

export function FootnoteText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-xs ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      {children}
    </p>
  );
}

export function HelperText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm mt-1 ${className}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </p>
  );
}

export function HintText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-xs mt-1 flex items-center gap-1 ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      <Info className="w-3 h-3" />
      {children}
    </p>
  );
}

// Status Text Components (281-284)
export function ErrorText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm flex items-center gap-2 ${className}`} style={{ color: 'var(--tassir-error)' }}>
      <XCircle className="w-4 h-4" />
      {children}
    </p>
  );
}

export function SuccessText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm flex items-center gap-2 ${className}`} style={{ color: 'var(--tassir-success)' }}>
      <CheckCircle2 className="w-4 h-4" />
      {children}
    </p>
  );
}

export function InfoText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm flex items-center gap-2 ${className}`} style={{ color: 'var(--tassir-info)' }}>
      <AlertCircle className="w-4 h-4" />
      {children}
    </p>
  );
}

export function WarningText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm flex items-center gap-2 ${className}`} style={{ color: 'var(--tassir-warning)' }}>
      <AlertTriangle className="w-4 h-4" />
      {children}
    </p>
  );
}

// Text States (285-289)
export function MutedText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-sm ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      {children}
    </span>
  );
}

export function DisabledText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-sm opacity-40 ${className}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </span>
  );
}

export function EmphasizedText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <em className={`text-base italic ${className}`} style={{ color: 'var(--tassir-text-primary)' }}>
      {children}
    </em>
  );
}

export function StrongText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <strong className={`text-base ${className}`} style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      {children}
    </strong>
  );
}

// Code Components (290-291)
export function CodeInline({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <code 
      className={`px-2 py-0.5 rounded text-sm font-mono ${className}`}
      style={{ 
        background: 'rgba(15, 29, 74, 0.05)',
        color: 'var(--tassir-navy)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      {children}
    </code>
  );
}

export function CodeBlock({ 
  children, 
  language,
  className = '' 
}: { 
  children: React.ReactNode; 
  language?: string;
  className?: string;
}) {
  return (
    <div className={`rounded-lg overflow-hidden ${className}`}>
      {language && (
        <div 
          className="px-4 py-2 text-xs border-b"
          style={{ 
            background: 'rgba(15, 29, 74, 0.03)',
            color: 'var(--tassir-text-muted)',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          {language}
        </div>
      )}
      <pre 
        className="p-4 overflow-x-auto text-sm font-mono"
        style={{ 
          background: 'rgba(15, 29, 74, 0.02)',
          color: 'var(--tassir-navy)'
        }}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}

// Quote Components (292-293)
export function QuoteBlock({ 
  children,
  author,
  className = '' 
}: { 
  children: React.ReactNode;
  author?: string;
  className?: string;
}) {
  return (
    <div 
      className={`border-l-4 pl-6 py-4 ${className}`}
      style={{ borderColor: 'var(--tassir-orange)' }}
    >
      <p className="text-lg italic mb-2" style={{ color: 'var(--tassir-text-primary)' }}>
        "{children}"
      </p>
      {author && (
        <cite className="text-sm not-italic" style={{ color: 'var(--tassir-text-secondary)' }}>
          — {author}
        </cite>
      )}
    </div>
  );
}

export function Blockquote({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <blockquote 
      className={`border-l-2 pl-4 py-2 italic ${className}`}
      style={{ 
        borderColor: 'var(--tassir-glass-border)',
        color: 'var(--tassir-text-secondary)'
      }}
    >
      {children}
    </blockquote>
  );
}

// Legal & Metadata Text (294-297)
export function LegalText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-xs leading-relaxed ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      {children}
    </p>
  );
}

export function DisclaimerText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`text-xs p-4 rounded-lg ${className}`}
      style={{ 
        background: 'rgba(15, 29, 74, 0.03)',
        color: 'var(--tassir-text-muted)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <strong>Disclaimer:</strong> {children}
    </div>
  );
}

export function MetadataText({ 
  label,
  value,
  className = '' 
}: { 
  label: string;
  value: string | React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        {label}:
      </span>
      <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        {value}
      </span>
    </div>
  );
}

export function TimestampText({ 
  date,
  format = 'relative',
  className = '' 
}: { 
  date: Date;
  format?: 'relative' | 'absolute' | 'date' | 'time';
  className?: string;
}) {
  const formatDate = () => {
    switch (format) {
      case 'relative':
        return date.toLocaleString();
      case 'absolute':
        return date.toISOString();
      case 'date':
        return date.toLocaleDateString();
      case 'time':
        return date.toLocaleTimeString();
      default:
        return date.toLocaleString();
    }
  };

  return (
    <time className={`text-xs ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      {formatDate()}
    </time>
  );
}

// Label Components (298-300)
export function StatusText({ 
  status,
  children,
  className = '' 
}: { 
  status: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  children: React.ReactNode;
  className?: string;
}) {
  const colors = {
    success: 'var(--tassir-success)',
    warning: 'var(--tassir-warning)',
    error: 'var(--tassir-error)',
    info: 'var(--tassir-info)',
    neutral: 'var(--tassir-text-secondary)'
  };

  return (
    <span 
      className={`inline-flex items-center gap-1 text-sm px-2 py-0.5 rounded ${className}`}
      style={{ 
        color: colors[status],
        background: `${colors[status]}15`
      }}
    >
      {children}
    </span>
  );
}

export function KPILabelText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`text-xs uppercase tracking-wide mb-1 ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      {children}
    </div>
  );
}

export function AIInsightLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded ${className}`}
      style={{ 
        background: 'rgba(66, 0, 166, 0.1)',
        color: 'var(--tassir-purple)'
      }}
    >
      <Sparkles className="w-3 h-3" />
      {children}
    </div>
  );
}

export function ConfidenceLabel({ 
  confidence,
  className = '' 
}: { 
  confidence: number;
  className?: string;
}) {
  const color = confidence >= 80 ? 'var(--tassir-success)' : 
                confidence >= 60 ? 'var(--tassir-warning)' : 
                'var(--tassir-error)';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        Confidence:
      </span>
      <span className="text-sm" style={{ color, fontWeight: 500 }}>
        {confidence}%
      </span>
    </div>
  );
}

export function RiskLabel({ 
  risk,
  className = '' 
}: { 
  risk: 'low' | 'medium' | 'high' | 'critical';
  className?: string;
}) {
  const config = {
    low: { color: 'var(--tassir-success)', label: 'Low Risk' },
    medium: { color: 'var(--tassir-warning)', label: 'Medium Risk' },
    high: { color: 'var(--tassir-error)', label: 'High Risk' },
    critical: { color: 'var(--tassir-error)', label: 'Critical Risk' }
  };

  return (
    <span 
      className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded ${className}`}
      style={{ 
        background: `${config[risk].color}15`,
        color: config[risk].color,
        fontWeight: 500
      }}
    >
      {config[risk].label}
    </span>
  );
}

export function PriorityLabel({ 
  priority,
  className = '' 
}: { 
  priority: 'low' | 'medium' | 'high' | 'urgent';
  className?: string;
}) {
  const config = {
    low: { color: 'var(--tassir-text-secondary)', label: 'Low' },
    medium: { color: 'var(--tassir-info)', label: 'Medium' },
    high: { color: 'var(--tassir-warning)', label: 'High' },
    urgent: { color: 'var(--tassir-error)', label: 'Urgent' }
  };

  return (
    <span 
      className={`inline-flex items-center text-xs px-2 py-1 rounded ${className}`}
      style={{ 
        background: `${config[priority].color}15`,
        color: config[priority].color,
        fontWeight: 500
      }}
    >
      {config[priority].label}
    </span>
  );
}

export function CategoryLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span 
      className={`inline-block text-xs px-2 py-1 rounded ${className}`}
      style={{ 
        background: 'rgba(15, 29, 74, 0.08)',
        color: 'var(--tassir-navy)'
      }}
    >
      {children}
    </span>
  );
}

// Language Switch Text (301)
export function LanguageSwitchText({ 
  currentLang,
  languages,
  onSwitch,
  className = '' 
}: { 
  currentLang: string;
  languages: Array<{ code: string; label: string }>;
  onSwitch?: (code: string) => void;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {languages.map((lang, index) => (
        <React.Fragment key={lang.code}>
          <button
            onClick={() => onSwitch?.(lang.code)}
            className="text-xs transition-colors"
            style={{
              color: currentLang === lang.code ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)',
              fontWeight: currentLang === lang.code ? 600 : 400
            }}
          >
            {lang.label}
          </button>
          {index < languages.length - 1 && (
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>|</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}