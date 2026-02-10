import React, { useState } from 'react';
import { MoreVertical, MoreHorizontal, ChevronDown } from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  destructive?: boolean;
  divider?: boolean;
}

// Action Menu (401)
export function ActionMenu({ 
  items,
  trigger,
  className = '' 
}: {
  items: MenuItem[];
  trigger?: React.ReactNode;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg transition-all hover:bg-white/50"
        style={{ color: 'var(--tassir-navy)' }}
      >
        {trigger || <MoreVertical className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div 
            className="absolute right-0 top-full mt-2 w-56 rounded-lg shadow-xl py-2 z-50"
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              border: '1px solid var(--tassir-glass-border)',
              backdropFilter: 'blur(20px)'
            }}
          >
            {items.map((item, index) => (
              <div key={item.id}>
                {item.divider && index > 0 && (
                  <div 
                    className="my-2 h-px"
                    style={{ background: 'var(--tassir-glass-border)' }}
                  />
                )}
                <button
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick();
                      setIsOpen(false);
                    }
                  }}
                  disabled={item.disabled}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80"
                  style={{
                    color: item.destructive ? 'var(--tassir-error)' : 'var(--tassir-navy)'
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Context Menu (402)
export function ContextMenu({ 
  items,
  trigger,
  className = '' 
}: {
  items: MenuItem[];
  trigger: React.ReactNode;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <div onContextMenu={(e) => {
        e.preventDefault();
        setIsOpen(true);
      }}>
        {trigger}
      </div>

      {isOpen && (
        <div>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div 
            className="absolute right-0 top-0 w-56 rounded-lg shadow-xl py-2 z-50"
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              border: '1px solid var(--tassir-glass-border)',
              backdropFilter: 'blur(20px)'
            }}
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick();
                    setIsOpen(false);
                  }
                }}
                disabled={item.disabled}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80"
                style={{
                  color: item.destructive ? 'var(--tassir-error)' : 'var(--tassir-navy)'
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Overflow Menu (403)
export function OverflowMenu({ 
  items,
  className = '' 
}: {
  items: MenuItem[];
  className?: string;
}) {
  return (
    <ActionMenu
      items={items}
      trigger={<MoreHorizontal className="w-5 h-5" />}
      className={className}
    />
  );
}

// Kebab Menu (404)
export function KebabMenu({ 
  items,
  className = '' 
}: {
  items: MenuItem[];
  className?: string;
}) {
  return (
    <ActionMenu
      items={items}
      trigger={<MoreVertical className="w-5 h-5" />}
      className={className}
    />
  );
}

// Dropdown Button (352)
export function DropdownButton({ 
  label,
  items,
  className = '' 
}: {
  label: string;
  items: MenuItem[];
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        {label}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div 
            className="absolute left-0 top-full mt-2 w-56 rounded-lg shadow-xl py-2 z-50"
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              border: '1px solid var(--tassir-glass-border)',
              backdropFilter: 'blur(20px)'
            }}
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick();
                    setIsOpen(false);
                  }
                }}
                disabled={item.disabled}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80"
                style={{
                  color: item.destructive ? 'var(--tassir-error)' : 'var(--tassir-navy)'
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Bulk Action Bar (408)
export function BulkActionBar({ 
  selectedCount,
  actions,
  onClearSelection,
  className = '' 
}: {
  selectedCount: number;
  actions: React.ReactNode;
  onClearSelection?: () => void;
  className?: string;
}) {
  if (selectedCount === 0) return null;

  return (
    <div 
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-4 rounded-xl shadow-2xl z-50 ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        border: '1px solid var(--tassir-glass-border)',
        backdropFilter: 'blur(20px)'
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {selectedCount} selected
        </span>
        {onClearSelection && (
          <button
            onClick={onClearSelection}
            className="text-xs px-2 py-1 rounded hover:bg-white/50 transition-colors"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Clear
          </button>
        )}
      </div>
      <div 
        className="w-px h-6"
        style={{ background: 'var(--tassir-glass-border)' }}
      />
      <div className="flex items-center gap-2">
        {actions}
      </div>
    </div>
  );
}

// Split Button (351)
export function SplitButton({ 
  primaryLabel,
  primaryAction,
  menuItems,
  className = '' 
}: {
  primaryLabel: string;
  primaryAction: () => void;
  menuItems: MenuItem[];
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative inline-flex ${className}`}>
      <button
        onClick={primaryAction}
        className="px-6 py-2.5 rounded-l-lg font-medium transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        {primaryLabel}
      </button>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-3 py-2.5 rounded-r-lg border-l transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white',
            borderColor: 'rgba(255, 255, 255, 0.2)'
          }}
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        {isOpen && (
          <div>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <div 
              className="absolute right-0 top-full mt-2 w-56 rounded-lg shadow-xl py-2 z-50"
              style={{
                background: 'rgba(255, 255, 255, 0.98)',
                border: '1px solid var(--tassir-glass-border)',
                backdropFilter: 'blur(20px)'
              }}
            >
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick();
                      setIsOpen(false);
                    }
                  }}
                  disabled={item.disabled}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/80"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Toggle Button (353)
export function ToggleButton({ 
  isActive,
  onToggle,
  activeLabel,
  inactiveLabel,
  className = '' 
}: {
  isActive: boolean;
  onToggle: () => void;
  activeLabel: string;
  inactiveLabel: string;
  className?: string;
}) {
  return (
    <button
      onClick={onToggle}
      className={`px-6 py-2.5 rounded-lg font-medium transition-all ${className}`}
      style={{
        background: isActive ? 'var(--tassir-navy)' : 'white',
        color: isActive ? 'white' : 'var(--tassir-navy)',
        border: `1px solid ${isActive ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`
      }}
    >
      {isActive ? activeLabel : inactiveLabel}
    </button>
  );
}

// Row Actions (409-410)
export function RowActions({ 
  actions,
  className = '' 
}: {
  actions: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {actions}
    </div>
  );
}

export function InlineRowActions({ 
  actions,
  className = '' 
}: {
  actions: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      {actions}
    </div>
  );
}