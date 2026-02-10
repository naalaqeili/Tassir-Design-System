import { Palette, Type, Layout, Sparkles, Shield, CheckCircle2, XCircle } from "lucide-react";

export default function BrandGuidelinesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Brand Guidelines</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          The single source of truth for Tassir's visual identity, verbal guidelines, and structural consistency rules.
        </p>
      </div>

      {/* Brand Foundations */}
      <section className="tassir-card p-8 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>Brand Foundations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Brand Name</h3>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>Tassir</p>
          </div>

          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Mission</h3>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              To provide government agencies and enterprises with a design system that ensures 
              visual consistency, accessibility, and operational excellence.
            </p>
          </div>

          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Brand Values</h3>
            <ul className="list-disc list-inside space-y-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              <li>Professionalism</li>
              <li>Reliability</li>
              <li>Accessibility</li>
              <li>Innovation</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Brand Personality</h3>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              Confident, modern, formal, trustworthy, and authoritative
            </p>
          </div>
        </div>

        <div className="pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Tone of Voice</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Style</p>
              <p style={{ color: 'var(--tassir-text-secondary)' }}>Formal yet approachable</p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Authority</p>
              <p style={{ color: 'var(--tassir-text-secondary)' }}>Authoritative with clarity</p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Language</p>
              <p style={{ color: 'var(--tassir-text-secondary)' }}>Global, inclusive</p>
            </div>
          </div>
        </div>
      </section>

      {/* Color System */}
      <section className="tassir-card p-8 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Palette size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>Color System</h2>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Primary Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="space-y-2">
              <div className="h-24 rounded-lg" style={{ background: '#0F1D4A' }}></div>
              <p className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>Navy</p>
              <code className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>#0F1D4A</code>
              <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                Primary elements, buttons, headers
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-24 rounded-lg border" style={{ background: '#F7F9FF', borderColor: 'var(--tassir-glass-border)' }}></div>
              <p className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>Background</p>
              <code className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>#F7F9FF</code>
              <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                Page background
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-24 rounded-lg" style={{ background: '#E9EEF7' }}></div>
              <p className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>Section</p>
              <code className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>#E9EEF7</code>
              <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                Dividers, separators
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-24 rounded-lg" style={{ background: '#FF8329' }}></div>
              <p className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>Orange</p>
              <code className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>#FF8329</code>
              <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                Highlights, CTAs
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>AI Purple</h3>
          <div className="p-6 rounded-lg space-y-2" style={{ background: '#4200A6' }}>
            <p className="font-medium text-white">Reserved exclusively for AI-powered features</p>
            <code className="text-sm text-white opacity-90">#4200A6</code>
            <p className="text-sm text-white opacity-80">
              Use only for AI suggestions, predictions, confidence indicators, and AI-branded components
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Functional Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {[
              { name: 'Success', hex: '#22C55E', use: 'Confirmations, success states' },
              { name: 'Warning', hex: '#F59E0B', use: 'Cautions, alerts' },
              { name: 'Error', hex: '#EF4444', use: 'Errors, destructive actions' },
              { name: 'Info', hex: '#3B82F6', use: 'Information, tips' },
            ].map((color) => (
              <div key={color.name} className="space-y-2">
                <div className="h-16 rounded-lg" style={{ background: color.hex }}></div>
                <p className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>{color.name}</p>
                <code className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>{color.hex}</code>
                <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>{color.use}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Usage Rules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-lg space-y-2" style={{ background: 'var(--tassir-section)' }}>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} style={{ color: 'var(--tassir-success)' }} />
                <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Do</p>
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <li>Use navy for primary actions</li>
                <li>Maintain 4.5:1 contrast ratio minimum</li>
                <li>Reserve purple exclusively for AI features</li>
                <li>Use orange sparingly for emphasis</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg space-y-2" style={{ background: 'var(--tassir-section)' }}>
              <div className="flex items-center gap-2">
                <XCircle size={20} style={{ color: 'var(--tassir-error)' }} />
                <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Don't</p>
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <li>Mix purple with non-AI features</li>
                <li>Use orange as a primary color</li>
                <li>Create gradients without approval</li>
                <li>Modify brand colors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="tassir-card p-8 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Type size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>Typography System</h2>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Font Stack</h3>
          <code className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            -apple-system, BlinkMacSystemFont, "Inter", "SF Pro", "Segoe UI", "Roboto", "Helvetica Neue", sans-serif
          </code>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Type Scale</h3>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <h1 style={{ color: 'var(--tassir-navy)' }}>Heading 1 - 32px / 2rem</h1>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <h2 style={{ color: 'var(--tassir-navy)' }}>Heading 2 - 24px / 1.5rem</h2>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <h3 style={{ color: 'var(--tassir-navy)' }}>Heading 3 - 20px / 1.25rem</h3>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <h4 style={{ color: 'var(--tassir-navy)' }}>Heading 4 - 18px / 1.125rem</h4>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <p style={{ color: 'var(--tassir-text-secondary)' }}>Body Text - 14px / 0.875rem (optimized for long-session readability)</p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <small style={{ color: 'var(--tassir-text-secondary)' }}>Caption Text - 12px / 0.75rem</small>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ color: 'var(--tassir-navy)' }}>Font Weights</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {[
              { weight: '400', label: 'Regular' },
              { weight: '500', label: 'Medium' },
              { weight: '600', label: 'Semibold' },
              { weight: '700', label: 'Bold' },
            ].map((w) => (
              <div key={w.weight} className="p-4 rounded-lg text-center" style={{ background: 'var(--tassir-section)' }}>
                <p style={{ fontWeight: w.weight, color: 'var(--tassir-navy)' }}>Aa</p>
                <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>{w.label}</p>
                <code className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>{w.weight}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Glassmorphism */}
      <section className="tassir-card p-8 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Layout size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>Glassmorphism Style</h2>
        </div>

        <p style={{ color: 'var(--tassir-text-secondary)' }}>
          Controlled light glassmorphism with subtle transparency and blur effects. Maintains professionalism 
          while providing visual depth suitable for executive dashboards and government platforms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="tassir-glass p-6 space-y-2">
            <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Standard Glass</p>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              backdrop-filter: blur(12px)
            </code>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              background: rgba(255, 255, 255, 0.7)
            </code>
          </div>

          <div className="tassir-glass-strong p-6 space-y-2">
            <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Strong Glass</p>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              backdrop-filter: blur(12px)
            </code>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              background: rgba(255, 255, 255, 0.85)
            </code>
          </div>

          <div className="tassir-card p-6 space-y-2">
            <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Card Style</p>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              With shadow & border
            </code>
            <code className="text-xs block" style={{ color: 'var(--tassir-text-secondary)' }}>
              Border radius: 12px
            </code>
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="tassir-card p-8 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>Accessibility Standards</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>WCAG 2.1 AA Compliance</h3>
            <ul className="list-disc list-inside space-y-2 mt-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              <li>Minimum 4.5:1 contrast ratio for body text</li>
              <li>Minimum 3:1 contrast ratio for large text</li>
              <li>Keyboard navigation for all interactive elements</li>
              <li>ARIA labels and landmarks</li>
              <li>Focus indicators on all focusable elements</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Additional Support</h3>
            <ul className="list-disc list-inside space-y-2 mt-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              <li>Screen reader compatibility</li>
              <li>High contrast mode</li>
              <li>Skip navigation links</li>
              <li>Semantic HTML structure</li>
              <li>RTL language support</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
