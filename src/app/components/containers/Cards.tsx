import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  XCircle,
  Sparkles,
  Lock,
  Eye,
  EyeOff,
  Archive,
  RotateCcw,
  ChevronRight
} from 'lucide-react';

// Base Card Types
export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

// 121. Standard Card
export function StandardCard({ children, className = '', onClick, style }: CardProps) {
  return (
    <div 
      className={`p-6 rounded-lg ${onClick ? 'cursor-pointer hover:shadow-lg' : ''} transition-all ${className}`}
      onClick={onClick}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        ...style
      }}
    >
      {children}
    </div>
  );
}

// 122. Glass Card (already exists, export reference)
export { GlassCard } from '../GlassCard';

// 123. Elevated Card
export function ElevatedCard({ children, className = '', onClick }: CardProps) {
  return (
    <div 
      className={`p-6 rounded-lg shadow-lg ${onClick ? 'cursor-pointer hover:shadow-xl' : ''} transition-all ${className}`}
      onClick={onClick}
      style={{
        background: 'white',
        boxShadow: '0 4px 20px rgba(15, 29, 74, 0.08)'
      }}
    >
      {children}
    </div>
  );
}

// 124. Flat Card
export function FlatCard({ children, className = '', onClick }: CardProps) {
  return (
    <div 
      className={`p-6 rounded-lg ${onClick ? 'cursor-pointer hover:bg-white' : ''} transition-all ${className}`}
      onClick={onClick}
      style={{
        background: 'var(--tassir-section)',
        border: 'none'
      }}
    >
      {children}
    </div>
  );
}

// 125. Interactive Card
export function InteractiveCard({ 
  children, 
  className = '', 
  onClick,
  isSelected = false
}: CardProps & { isSelected?: boolean }) {
  return (
    <div 
      className={`p-6 rounded-lg cursor-pointer transition-all group ${className}`}
      onClick={onClick}
      style={{
        background: isSelected ? 'rgba(15, 29, 74, 0.05)' : 'white',
        border: `2px solid ${isSelected ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
        transform: isSelected ? 'translateY(-2px)' : 'none'
      }}
    >
      {children}
    </div>
  );
}

// 126. KPI Card
export function KPICard({ 
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  trend,
  className = ''
}: {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}) {
  const changeColors = {
    positive: 'var(--tassir-success)',
    negative: 'var(--tassir-error)',
    neutral: 'var(--tassir-text-secondary)'
  };

  return (
    <StandardCard className={className}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {title}
        </div>
        {Icon && (
          <div 
            className="p-2 rounded-lg"
            style={{ background: 'rgba(15, 29, 74, 0.05)' }}
          >
            <Icon className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          </div>
        )}
      </div>
      <div className="text-3xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
        {value}
      </div>
      {change && (
        <div className="flex items-center gap-1 text-sm" style={{ color: changeColors[changeType] }}>
          {trend === 'up' && <TrendingUp className="w-4 h-4" />}
          {trend === 'down' && <TrendingDown className="w-4 h-4" />}
          <span>{change}</span>
        </div>
      )}
    </StandardCard>
  );
}

// 127. Status Card
export function StatusCard({ 
  status = 'info',
  title,
  message,
  actions,
  dismissible = false,
  onDismiss
}: {
  status?: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  actions?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}) {
  const statusConfig = {
    success: { icon: CheckCircle2, color: 'var(--tassir-success)', bg: 'rgba(34, 197, 94, 0.1)' },
    warning: { icon: AlertTriangle, color: 'var(--tassir-warning)', bg: 'rgba(255, 131, 41, 0.1)' },
    error: { icon: XCircle, color: 'var(--tassir-error)', bg: 'rgba(239, 68, 68, 0.1)' },
    info: { icon: Info, color: 'var(--tassir-text-secondary)', bg: 'rgba(15, 29, 74, 0.05)' }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div 
      className="p-6 rounded-lg"
      style={{
        background: config.bg,
        border: `1px solid ${config.color}`
      }}
    >
      <div className="flex items-start gap-4">
        <Icon className="w-6 h-6 flex-shrink-0" style={{ color: config.color }} />
        <div className="flex-1">
          <h4 className="mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {title}
          </h4>
          <p className="text-sm mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
            {message}
          </p>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
        {dismissible && onDismiss && (
          <button
            onClick={onDismiss}
            className="text-xl leading-none p-1 hover:bg-white/50 rounded transition-colors"
            style={{ color: 'var(--tassir-text-muted)' }}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

// 131. AI Insight Card
export function AIInsightCard({ 
  title,
  insight,
  confidence,
  actions,
  className = ''
}: {
  title: string;
  insight: string;
  confidence?: number;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div 
      className={`p-6 rounded-lg ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(66, 0, 166, 0.05), rgba(66, 0, 166, 0.02))',
        border: '1px solid rgba(66, 0, 166, 0.2)'
      }}
    >
      <div className="flex items-start gap-3 mb-3">
        <div 
          className="p-2 rounded-lg"
          style={{ background: 'var(--tassir-purple)' }}
        >
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="mb-1" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
            {title}
          </h4>
          {confidence !== undefined && (
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
              <span>Confidence:</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/50 max-w-[100px]">
                <div 
                  className="h-full rounded-full"
                  style={{ 
                    width: `${confidence}%`,
                    background: 'var(--tassir-purple)'
                  }}
                />
              </div>
              <span>{confidence}%</span>
            </div>
          )}
        </div>
      </div>
      <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-primary)' }}>
        {insight}
      </p>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}

// 132. Recommendation Card
export function RecommendationCard({ 
  title,
  description,
  impact = 'medium',
  effort = 'medium',
  onAccept,
  onDismiss
}: {
  title: string;
  description: string;
  impact?: 'low' | 'medium' | 'high';
  effort?: 'low' | 'medium' | 'high';
  onAccept?: () => void;
  onDismiss?: () => void;
}) {
  const impactColors = {
    low: 'var(--tassir-text-secondary)',
    medium: 'var(--tassir-warning)',
    high: 'var(--tassir-success)'
  };

  return (
    <StandardCard>
      <div className="flex items-start gap-3">
        <div 
          className="p-2 rounded-lg"
          style={{ background: 'rgba(255, 131, 41, 0.1)' }}
        >
          <Sparkles className="w-5 h-5" style={{ color: 'var(--tassir-orange)' }} />
        </div>
        <div className="flex-1">
          <h4 className="mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {title}
          </h4>
          <p className="text-sm mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
            {description}
          </p>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>Impact:</span>
              <span 
                className="text-xs px-2 py-0.5 rounded font-medium"
                style={{ 
                  background: 'white',
                  color: impactColors[impact]
                }}
              >
                {impact.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>Effort:</span>
              <span 
                className="text-xs px-2 py-0.5 rounded"
                style={{ 
                  background: 'white',
                  color: 'var(--tassir-text-secondary)'
                }}
              >
                {effort.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onAccept && (
              <button
                onClick={onAccept}
                className="px-4 py-2 text-sm rounded-lg transition-all"
                style={{
                  background: 'var(--tassir-navy)',
                  color: 'white'
                }}
              >
                Accept
              </button>
            )}
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="px-4 py-2 text-sm rounded-lg transition-all"
                style={{
                  background: 'white',
                  border: '1px solid var(--tassir-glass-border)',
                  color: 'var(--tassir-text-secondary)'
                }}
              >
                Dismiss
              </button>
            )}
          </div>
        </div>
      </div>
    </StandardCard>
  );
}

// 153. Locked Card
export function LockedCard({ 
  title,
  message = "You don't have permission to view this content",
  icon: Icon = Lock,
  onRequestAccess
}: {
  title: string;
  message?: string;
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  onRequestAccess?: () => void;
}) {
  return (
    <StandardCard>
      <div className="text-center py-8">
        <div 
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'rgba(15, 29, 74, 0.05)' }}
        >
          <Icon className="w-8 h-8" style={{ color: 'var(--tassir-text-muted)' }} />
        </div>
        <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
          {title}
        </h4>
        <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
        {onRequestAccess && (
          <button
            onClick={onRequestAccess}
            className="px-6 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'var(--tassir-navy)',
              color: 'white'
            }}
          >
            Request Access
          </button>
        )}
      </div>
    </StandardCard>
  );
}

// 155. Archived Card
export function ArchivedCard({ 
  children,
  onRestore,
  className = ''
}: CardProps & { onRestore?: () => void }) {
  return (
    <div 
      className={`p-6 rounded-lg relative ${className}`}
      style={{
        background: 'rgba(15, 29, 74, 0.02)',
        border: '1px dashed var(--tassir-glass-border)',
        opacity: 0.7
      }}
    >
      <div className="absolute top-3 right-3">
        <div 
          className="flex items-center gap-1 px-2 py-1 rounded text-xs"
          style={{
            background: 'white',
            color: 'var(--tassir-text-muted)'
          }}
        >
          <Archive className="w-3 h-3" />
          Archived
        </div>
      </div>
      {children}
      {onRestore && (
        <button
          onClick={onRestore}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg mt-4 transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          <RotateCcw className="w-4 h-4" />
          Restore
        </button>
      )}
    </div>
  );
}

// 157. Card Group
export function CardGroup({ 
  title,
  description,
  children,
  viewAll,
  columns = 3
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  viewAll?: { label: string; href: string };
  columns?: 2 | 3 | 4;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="mb-1" style={{ color: 'var(--tassir-navy)' }}>
            {title}
          </h3>
          {description && (
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {description}
            </p>
          )}
        </div>
        {viewAll && (
          <a
            href={viewAll.href}
            className="flex items-center gap-2 text-sm transition-colors"
            style={{ color: 'var(--tassir-navy)' }}
          >
            {viewAll.label}
            <ChevronRight className="w-4 h-4" />
          </a>
        )}
      </div>
      <div className={`grid grid-cols-1 md:grid-cols-${columns} gap-6`}>
        {children}
      </div>
    </div>
  );
}

// Skeleton/Loading Cards
export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <StandardCard className={className}>
      <div className="animate-pulse">
        <div className="h-4 rounded mb-3" style={{ background: 'var(--tassir-section)', width: '60%' }} />
        <div className="h-8 rounded mb-2" style={{ background: 'var(--tassir-section)', width: '40%' }} />
        <div className="h-3 rounded" style={{ background: 'var(--tassir-section)', width: '80%' }} />
      </div>
    </StandardCard>
  );
}

// Empty State Card
export function EmptyCard({ 
  icon: Icon,
  title,
  message,
  action
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  title: string;
  message: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <StandardCard>
      <div className="text-center py-12">
        <Icon className="w-16 h-16 mx-auto mb-4 opacity-20" style={{ color: 'var(--tassir-navy)' }} />
        <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
          {title}
        </h4>
        <p className="text-sm mb-6" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
        {action && (
          <button
            onClick={action.onClick}
            className="px-6 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'var(--tassir-navy)',
              color: 'white'
            }}
          >
            {action.label}
          </button>
        )}
      </div>
    </StandardCard>
  );
}

// Add aliases for common naming patterns
export const Card = StandardCard;
export const MetricCard = KPICard;
export const StatCard = KPICard;
export const InfoCard = StatusCard;

// Action Card
export function ActionCard({ 
  title,
  description,
  icon,
  onClick,
  className = ''
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <div 
      className={`p-6 rounded-lg cursor-pointer transition-all hover:shadow-lg group ${className}`}
      onClick={onClick}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <div className="flex items-start gap-4">
        <div 
          className="p-3 rounded-lg transition-all group-hover:scale-110"
          style={{ background: 'rgba(15, 29, 74, 0.08)' }}
        >
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {title}
          </h4>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {description}
          </p>
        </div>
        <ChevronRight 
          className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" 
          style={{ color: 'var(--tassir-text-muted)' }}
        />
      </div>
    </div>
  );
}

// Collapsible Card
export function CollapsibleCard({ 
  title,
  children,
  defaultExpanded = false,
  className = ''
}: {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  return (
    <StandardCard className={className}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-left mb-4"
      >
        <h4 style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {title}
        </h4>
        <ChevronRight 
          className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          style={{ color: 'var(--tassir-navy)' }}
        />
      </button>
      {isExpanded && <div>{children}</div>}
    </StandardCard>
  );
}

// Hover Card
export function HoverCard({ 
  children,
  className = ''
}: CardProps) {
  return (
    <div 
      className={`p-6 rounded-lg transition-all hover:shadow-xl hover:-translate-y-1 ${className}`}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      {children}
    </div>
  );
}

// Clickable Card
export function ClickableCard({ 
  children,
  onClick,
  className = ''
}: CardProps) {
  return (
    <div 
      className={`p-6 rounded-lg cursor-pointer transition-all hover:shadow-lg active:scale-95 ${className}`}
      onClick={onClick}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      {children}
    </div>
  );
}

// Selectable Card
export function SelectableCard({ 
  children,
  isSelected = false,
  onSelect,
  className = ''
}: CardProps & { isSelected?: boolean; onSelect?: () => void }) {
  return (
    <div 
      className={`p-6 rounded-lg cursor-pointer transition-all ${className}`}
      onClick={onSelect}
      style={{
        background: isSelected ? 'rgba(15, 29, 74, 0.05)' : 'white',
        border: `2px solid ${isSelected ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
        boxShadow: isSelected ? '0 4px 12px rgba(15, 29, 74, 0.1)' : 'none'
      }}
    >
      {children}
    </div>
  );
}

// Draggable Card
export function DraggableCard({ 
  children,
  className = ''
}: CardProps) {
  return (
    <div 
      draggable
      className={`p-6 rounded-lg cursor-move transition-all hover:shadow-lg ${className}`}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      {children}
    </div>
  );
}

// Grid Card
export function GridCard({ 
  children,
  span = 1,
  className = ''
}: CardProps & { span?: 1 | 2 | 3 | 4 }) {
  return (
    <div 
      className={`p-6 rounded-lg ${className}`}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        gridColumn: `span ${span}`
      }}
    >
      {children}
    </div>
  );
}