import React, { useState } from 'react';
import { ChevronDown, ChevronRight, X, ChevronLeft } from 'lucide-react';

// 158. Panel
export function Panel({ 
  children,
  className = '',
  style
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div 
      className={`glass-panel p-6 rounded-lg ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

// 159. Glass Panel
export function GlassPanel({ 
  children,
  className = '',
  size = 'md'
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div className={`glass-panel-lg rounded-2xl ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
}

// 160. Collapsible Panel
export function CollapsiblePanel({ 
  title,
  children,
  defaultExpanded = true,
  icon
}: {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  icon?: React.ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="glass-panel rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <h4 style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {title}
          </h4>
        </div>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />
        ) : (
          <ChevronRight className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />
        )}
      </button>
      {isExpanded && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  );
}

// 162. Side Panel
export function SidePanel({ 
  isOpen,
  onClose,
  title,
  children,
  position = 'right',
  width = '400px'
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: 'left' | 'right';
  width?: string;
}) {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div 
        className={`fixed top-0 ${position === 'right' ? 'right-0' : 'left-0'} h-full z-50 shadow-2xl`}
        style={{
          width,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          transform: isOpen ? 'translateX(0)' : position === 'right' ? 'translateX(100%)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease-in-out'
        }}
      >
        <div className="h-full flex flex-col">
          <div 
            className="flex items-center justify-between p-6 border-b"
            style={{ borderColor: 'var(--tassir-glass-border)' }}
          >
            <h3 style={{ color: 'var(--tassir-navy)' }}>{title}</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
              style={{ color: 'var(--tassir-text-muted)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

// 163. Inspector Panel
export function InspectorPanel({ 
  isOpen,
  onClose,
  title,
  sections
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  sections: Array<{
    title: string;
    content: React.ReactNode;
    defaultExpanded?: boolean;
  }>;
}) {
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} title={title} width="360px">
      <div className="space-y-4">
        {sections.map((section, index) => (
          <CollapsiblePanel
            key={index}
            title={section.title}
            defaultExpanded={section.defaultExpanded}
          >
            {section.content}
          </CollapsiblePanel>
        ))}
      </div>
    </SidePanel>
  );
}

// 164. Settings Panel
export function SettingsPanel({ 
  isOpen,
  onClose,
  settings
}: {
  isOpen: boolean;
  onClose: () => void;
  settings: Array<{
    category: string;
    items: Array<{
      label: string;
      description?: string;
      control: React.ReactNode;
    }>;
  }>;
}) {
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} title="Settings" width="480px">
      <div className="space-y-6">
        {settings.map((category, catIndex) => (
          <div key={catIndex}>
            <h4 className="mb-4 text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
              {category.category}
            </h4>
            <div className="space-y-4">
              {category.items.map((item, itemIndex) => (
                <div 
                  key={itemIndex}
                  className="flex items-start justify-between gap-4 pb-4 border-b last:border-0"
                  style={{ borderColor: 'var(--tassir-glass-border)' }}
                >
                  <div className="flex-1">
                    <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      {item.label}
                    </div>
                    {item.description && (
                      <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    {item.control}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SidePanel>
  );
}

// 165. Filter Panel
export function FilterPanel({ 
  isOpen,
  onClose,
  filters,
  onApply,
  onReset
}: {
  isOpen: boolean;
  onClose: () => void;
  filters: Array<{
    label: string;
    control: React.ReactNode;
  }>;
  onApply: () => void;
  onReset: () => void;
}) {
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} title="Filters" width="360px">
      <div className="space-y-6">
        {filters.map((filter, index) => (
          <div key={index}>
            <label className="block mb-2 text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {filter.label}
            </label>
            {filter.control}
          </div>
        ))}
      </div>
      <div 
        className="flex gap-3 pt-6 mt-6 border-t"
        style={{ borderColor: 'var(--tassir-glass-border)' }}
      >
        <button
          onClick={onApply}
          className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          Apply Filters
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-text-secondary)'
          }}
        >
          Reset
        </button>
      </div>
    </SidePanel>
  );
}

// 167. Drawer
export function Drawer({ 
  isOpen,
  onClose,
  title,
  children,
  position = 'bottom',
  height = '60vh'
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  position?: 'bottom' | 'top' | 'right' | 'left';
  height?: string;
}) {
  if (!isOpen) return null;

  const isVertical = position === 'bottom' || position === 'top';
  const isHorizontal = position === 'right' || position === 'left';

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div 
        className={`fixed z-50 shadow-2xl ${
          isHorizontal 
            ? `top-0 ${position === 'right' ? 'right-0' : 'left-0'} h-full`
            : `left-0 right-0 ${position === 'bottom' ? 'bottom-0' : 'top-0'} rounded-t-2xl`
        }`}
        style={{
          ...(isHorizontal ? { width: height } : { height }),
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          transform: isOpen 
            ? 'translate(0, 0)' 
            : isHorizontal
              ? position === 'right' ? 'translateX(100%)' : 'translateX(-100%)'
              : position === 'bottom' ? 'translateY(100%)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease-in-out'
        }}
      >
        <div className="h-full flex flex-col">
          {title && (
            <div 
              className="flex items-center justify-between p-6 border-b"
              style={{ borderColor: 'var(--tassir-glass-border)' }}
            >
              <h3 style={{ color: 'var(--tassir-navy)' }}>{title}</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                style={{ color: 'var(--tassir-text-muted)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

// 168. Bottom Drawer
export function BottomDrawer(props: Parameters<typeof Drawer>[0]) {
  return <Drawer {...props} position="bottom" />;
}

// Add RightDrawer and LeftDrawer aliases
export function RightDrawer(props: Parameters<typeof Drawer>[0]) {
  return <Drawer {...props} position="right" />;
}

export function LeftDrawer(props: Parameters<typeof Drawer>[0]) {
  return <Drawer {...props} position="left" />;
}

export function PropertyPanel(props: Parameters<typeof InspectorPanel>[0]) {
  return <InspectorPanel {...props} />;
}

// 170. Context Drawer
export function ContextDrawer({ 
  isOpen,
  onClose,
  item,
  actions
}: {
  isOpen: boolean;
  onClose: () => void;
  item: {
    title: string;
    subtitle?: string;
    metadata?: Array<{ label: string; value: string | React.ReactNode }>;
  };
  actions?: React.ReactNode;
}) {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} height="auto">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h3 className="text-xl mb-1" style={{ color: 'var(--tassir-navy)' }}>
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {item.subtitle}
            </p>
          )}
        </div>

        {item.metadata && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {item.metadata.map((meta, index) => (
              <div key={index}>
                <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                  {meta.label}
                </div>
                <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {meta.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {actions && (
          <div className="flex items-center gap-3 pt-6 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            {actions}
          </div>
        )}
      </div>
    </Drawer>
  );
}

// 166. Details Panel
export function DetailsPanel({ 
  isOpen,
  onClose,
  title,
  details
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  details: Array<{
    label: string;
    value: string | React.ReactNode;
    icon?: React.ReactNode;
  }>;
}) {
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} title={title}>
      <div className="space-y-4">
        {details.map((detail, index) => (
          <div 
            key={index}
            className="pb-4 border-b last:border-0"
            style={{ borderColor: 'var(--tassir-glass-border)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              {detail.icon}
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {detail.label}
              </span>
            </div>
            <div className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              {detail.value}
            </div>
          </div>
        ))}
      </div>
    </SidePanel>
  );
}

// 167. Comparison Panel
export function ComparisonPanel({ 
  isOpen,
  onClose,
  leftItem,
  rightItem,
  title = "Comparison"
}: {
  isOpen: boolean;
  onClose: () => void;
  leftItem: {
    title: string;
    content: React.ReactNode;
  };
  rightItem: {
    title: string;
    content: React.ReactNode;
  };
  title?: string;
}) {
  return (
    <SidePanel isOpen={isOpen} onClose={onClose} title={title} width="800px">
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="mb-4 pb-3 border-b" style={{ 
            color: 'var(--tassir-navy)',
            borderColor: 'var(--tassir-glass-border)'
          }}>
            {leftItem.title}
          </h4>
          {leftItem.content}
        </div>
        <div>
          <h4 className="mb-4 pb-3 border-b" style={{ 
            color: 'var(--tassir-navy)',
            borderColor: 'var(--tassir-glass-border)'
          }}>
            {rightItem.title}
          </h4>
          {rightItem.content}
        </div>
      </div>
    </SidePanel>
  );
}