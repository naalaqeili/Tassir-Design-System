import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Shield, 
  Globe, 
  Palette, 
  Bell, 
  HelpCircle,
  Search,
  ChevronDown,
  Grid3x3,
  CheckCircle2,
  AlertTriangle,
  Info,
  Wifi,
  WifiOff,
  RefreshCw,
  Lock,
  Eye
} from 'lucide-react';
import { Link } from 'react-router';

// 1. App Shell
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--tassir-canvas)' }}>
      {children}
    </div>
  );
}

// 2. Global Header
export function GlobalHeader({ 
  logo, 
  appName = "Tassir",
  children 
}: { 
  logo?: string; 
  appName?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="glass-nav sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {logo && <img src={logo} alt={appName} className="h-10 w-auto" />}
            <span className="text-xl" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
              {appName}
            </span>
          </div>
          {children}
        </div>
      </div>
    </header>
  );
}

// 3. Global Footer
export function GlobalFooter({ 
  companyName = "Tassir Systems",
  year = new Date().getFullYear(),
  links 
}: { 
  companyName?: string;
  year?: number;
  links?: Array<{ label: string; href: string }>;
}) {
  return (
    <footer className="glass-panel mt-auto">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            © {year} {companyName}. All rights reserved.
          </p>
          {links && (
            <div className="flex items-center gap-6">
              {links.map(link => (
                <a 
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors"
                  style={{ color: 'var(--tassir-text-secondary)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

// 7. Mega Menu
export function MegaMenu({ 
  trigger, 
  sections 
}: { 
  trigger: React.ReactNode;
  sections: Array<{
    title: string;
    items: Array<{ label: string; description?: string; icon?: React.ReactNode; href: string }>;
  }>;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group">
      <button 
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="flex items-center gap-2 px-4 py-2"
        style={{ color: 'var(--tassir-navy)' }}
      >
        {trigger}
        <ChevronDown className="w-4 h-4" />
      </button>
      
      {isOpen && (
        <div 
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className="absolute left-0 top-full mt-2 w-[800px] rounded-2xl shadow-2xl p-8"
          style={{
            background: 'rgba(255, 255, 255, 0.98)',
            border: '1px solid var(--tassir-glass-border)',
            backdropFilter: 'blur(20px)'
          }}
        >
          <div className="grid grid-cols-3 gap-8">
            {sections.map(section => (
              <div key={section.title}>
                <h4 className="text-sm mb-4" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                  {section.title}
                </h4>
                <div className="space-y-2">
                  {section.items.map(item => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/80 transition-colors"
                    >
                      {item.icon && (
                        <div className="mt-0.5" style={{ color: 'var(--tassir-text-muted)' }}>
                          {item.icon}
                        </div>
                      )}
                      <div>
                        <div className="text-sm mb-0.5" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                          {item.label}
                        </div>
                        {item.description && (
                          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// 8-11. Context Switchers
export function ContextSwitcher({ 
  label,
  icon: Icon,
  options,
  value,
  onChange
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find(o => o.value === value);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
        style={{
          background: 'rgba(15, 29, 74, 0.05)',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        <Icon className="w-4 h-4" />
        <span className="text-sm">{selected?.label || label}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div 
            className="absolute top-full left-0 mt-2 w-64 rounded-lg shadow-xl py-2 z-50"
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              border: '1px solid var(--tassir-glass-border)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <div className="px-3 py-2 text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {label}
            </div>
            {options.map(option => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between px-4 py-2 hover:bg-white/80 transition-colors"
              >
                <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
                  {option.label}
                </span>
                {option.value === value && (
                  <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function OrganizationSwitcher({ organizations, value, onChange }: {
  organizations: Array<{ id: string; name: string }>;
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <ContextSwitcher
      label="Organization"
      icon={Building2}
      options={organizations.map(o => ({ value: o.id, label: o.name }))}
      value={value}
      onChange={onChange}
    />
  );
}

export function RoleSwitcher({ roles, value, onChange }: {
  roles: Array<{ id: string; name: string }>;
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <ContextSwitcher
      label="Role"
      icon={Shield}
      options={roles.map(r => ({ value: r.id, label: r.name }))}
      value={value}
      onChange={onChange}
    />
  );
}

export function LanguageSwitcher({ languages, value, onChange }: {
  languages: Array<{ code: string; name: string }>;
  value: string;
  onChange: (code: string) => void;
}) {
  return (
    <ContextSwitcher
      label="Language"
      icon={Globe}
      options={languages.map(l => ({ value: l.code, label: l.name }))}
      value={value}
      onChange={onChange}
    />
  );
}

export function ThemeSwitcher({ themes, value, onChange }: {
  themes: Array<{ id: string; name: string }>;
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <ContextSwitcher
      label="Theme"
      icon={Palette}
      options={themes.map(t => ({ value: t.id, label: t.name }))}
      value={value}
      onChange={onChange}
    />
  );
}

// 19. Environment Banner
export function EnvironmentBanner({ 
  environment = 'production',
  message 
}: { 
  environment?: 'development' | 'staging' | 'production' | 'demo';
  message?: string;
}) {
  const colors = {
    development: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
    staging: { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' },
    production: { bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
    demo: { bg: '#E9D5FF', text: '#6B21A8', border: '#C084FC' }
  };

  if (environment === 'production' && !message) return null;

  return (
    <div 
      className="py-2 px-6 text-center text-sm"
      style={{
        background: colors[environment].bg,
        color: colors[environment].text,
        borderBottom: `2px solid ${colors[environment].border}`
      }}
    >
      <span className="font-medium uppercase">{environment}</span>
      {message && <span className="ml-2">• {message}</span>}
    </div>
  );
}

// 20. Maintenance Banner
export function MaintenanceBanner({ 
  message = "Scheduled maintenance",
  scheduledTime,
  onDismiss
}: {
  message?: string;
  scheduledTime?: Date;
  onDismiss?: () => void;
}) {
  return (
    <div 
      className="py-3 px-6 flex items-center justify-between"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 131, 41, 0.1), rgba(255, 131, 41, 0.05))',
        borderBottom: '1px solid var(--tassir-orange)'
      }}
    >
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5" style={{ color: 'var(--tassir-orange)' }} />
        <div>
          <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {message}
          </span>
          {scheduledTime && (
            <span className="text-xs ml-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              Scheduled: {scheduledTime.toLocaleString()}
            </span>
          )}
        </div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-sm px-3 py-1 rounded hover:bg-white/50 transition-colors"
          style={{ color: 'var(--tassir-text-secondary)' }}
        >
          Dismiss
        </button>
      )}
    </div>
  );
}

// 21. System Status Bar
export function SystemStatusBar({ 
  status = 'operational',
  message,
  incidents = []
}: {
  status?: 'operational' | 'degraded' | 'outage';
  message?: string;
  incidents?: Array<{ id: string; title: string; severity: string }>;
}) {
  const statusConfig = {
    operational: { 
      icon: CheckCircle2, 
      color: 'var(--tassir-success)', 
      bg: 'rgba(34, 197, 94, 0.1)',
      text: 'All Systems Operational' 
    },
    degraded: { 
      icon: AlertTriangle, 
      color: 'var(--tassir-warning)', 
      bg: 'rgba(255, 131, 41, 0.1)',
      text: 'Degraded Performance' 
    },
    outage: { 
      icon: AlertTriangle, 
      color: 'var(--tassir-error)', 
      bg: 'rgba(239, 68, 68, 0.1)',
      text: 'Service Outage' 
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div 
      className="py-2 px-6 flex items-center gap-3"
      style={{
        background: config.bg,
        borderBottom: `1px solid ${config.color}`
      }}
    >
      <Icon className="w-4 h-4" style={{ color: config.color }} />
      <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        {message || config.text}
      </span>
      {incidents.length > 0 && (
        <span className="text-xs px-2 py-0.5 rounded" style={{ 
          background: 'white',
          color: 'var(--tassir-text-secondary)' 
        }}>
          {incidents.length} active incident{incidents.length !== 1 ? 's' : ''}
        </span>
      )}
    </div>
  );
}

// 27. Offline Indicator
export function OfflineIndicator({ isOnline = true }: { isOnline?: boolean }) {
  if (isOnline) return null;

  return (
    <div 
      className="py-2 px-6 flex items-center gap-3"
      style={{
        background: 'rgba(239, 68, 68, 0.1)',
        borderBottom: '1px solid var(--tassir-error)'
      }}
    >
      <WifiOff className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
      <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        You are currently offline. Some features may be unavailable.
      </span>
    </div>
  );
}

// 28. Sync Status Indicator
export function SyncStatusIndicator({ 
  status = 'synced',
  lastSyncTime
}: {
  status?: 'synced' | 'syncing' | 'error';
  lastSyncTime?: Date;
}) {
  const statusConfig = {
    synced: { icon: CheckCircle2, color: 'var(--tassir-success)', text: 'Synced' },
    syncing: { icon: RefreshCw, color: 'var(--tassir-text-secondary)', text: 'Syncing...' },
    error: { icon: AlertTriangle, color: 'var(--tassir-error)', text: 'Sync Error' }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(15, 29, 74, 0.03)' }}>
      <Icon 
        className={`w-3.5 h-3.5 ${status === 'syncing' ? 'animate-spin' : ''}`}
        style={{ color: config.color }} 
      />
      <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
        {config.text}
        {lastSyncTime && status === 'synced' && (
          <span className="ml-1">• {lastSyncTime.toLocaleTimeString()}</span>
        )}
      </span>
    </div>
  );
}

// 30. Version Indicator
export function VersionIndicator({ version = '1.0.0', buildNumber }: { version?: string; buildNumber?: string }) {
  return (
    <div className="text-xs px-3 py-1" style={{ color: 'var(--tassir-text-muted)' }}>
      v{version}
      {buildNumber && <span className="ml-1">({buildNumber})</span>}
    </div>
  );
}
