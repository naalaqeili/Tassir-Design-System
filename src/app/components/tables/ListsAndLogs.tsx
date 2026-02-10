import React, { ReactNode } from 'react';
import {
  ChevronRight, Check, X, AlertCircle, Info, AlertTriangle, CheckCircle,
  Clock, User, Activity, Shield, Lock, LogIn, DollarSign, Zap, ThumbsUp,
  ThumbsDown, MessageSquare, Bell, AlertOctagon, ListTodo, Flag, Link as LinkIcon,
  Calendar
} from 'lucide-react';

// 701. List View (Basic)
export function ListView({
  items = []
}: {
  items: Array<{ id: string; content: ReactNode }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <div
          key={item.id}
          className={`px-4 py-3 ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

// 702. List View (Compact)
export function CompactListView({
  items
}: {
  items: Array<{ id: string; content: ReactNode }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <div
          key={item.id}
          className={`px-3 py-2 text-sm ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)',
            color: 'var(--tassir-text-secondary)'
          }}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

// 703. List View (Card-based)
export function CardBasedListView({
  items
}: {
  items: Array<{ id: string; title: string; description?: string; meta?: string }>;
}) {
  return (
    <div className="space-y-3">
      {items.map(item => (
        <div
          key={item.id}
          className="p-4 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <h4 className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {item.title}
          </h4>
          {item.description && (
            <p className="text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              {item.description}
            </p>
          )}
          {item.meta && (
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {item.meta}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// 704. Grouped List
export function GroupedList({
  groups
}: {
  groups: Array<{ label: string; items: Array<{ id: string; content: ReactNode }> }>;
}) {
  return (
    <div className="space-y-4">
      {groups.map((group, groupIdx) => (
        <div key={groupIdx}>
          <h4 className="text-sm mb-2 px-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
            {group.label}
          </h4>
          <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
            {group.items.map((item, idx) => (
              <div
                key={item.id}
                className={`px-4 py-3 ${idx > 0 ? 'border-t' : ''}`}
                style={{
                  background: 'white',
                  borderColor: 'var(--tassir-glass-border)'
                }}
              >
                {item.content}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// 705. Expandable List
export function ExpandableList({
  items
}: {
  items: Array<{ id: string; title: string; content: ReactNode }>;
}) {
  const [expanded, setExpanded] = React.useState<string[]>([]);

  const toggle = (id: string) => {
    setExpanded(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <div key={item.id}>
          <button
            onClick={() => toggle(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 text-left ${idx > 0 ? 'border-t' : ''}`}
            style={{
              background: 'white',
              borderColor: 'var(--tassir-glass-border)'
            }}
          >
            <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              {item.title}
            </span>
            <ChevronRight
              className={`w-4 h-4 transition-transform ${expanded.includes(item.id) ? 'rotate-90' : ''}`}
              style={{ color: 'var(--tassir-text-muted)' }}
            />
          </button>
          {expanded.includes(item.id) && (
            <div className="px-4 py-3 border-t" style={{ background: 'var(--tassir-section)', borderColor: 'var(--tassir-glass-border)' }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// 706. Selectable List
export function SelectableList({
  items,
  selected,
  onSelect
}: {
  items: Array<{ id: string; content: ReactNode }>;
  selected: string[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <label
          key={item.id}
          className={`flex items-center gap-3 px-4 py-3 cursor-pointer ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: selected.includes(item.id) ? 'rgba(15, 29, 74, 0.05)' : 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          <input
            type="checkbox"
            checked={selected.includes(item.id)}
            onChange={() => onSelect(item.id)}
            className="w-4 h-4 rounded"
            style={{ accentColor: 'var(--tassir-navy)' }}
          />
          {item.content}
        </label>
      ))}
    </div>
  );
}

// 707. Actionable List
export function ActionableList({
  items
}: {
  items: Array<{ id: string; content: ReactNode; onClick: () => void }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <button
          key={item.id}
          onClick={item.onClick}
          className={`w-full px-4 py-3 text-left hover:bg-opacity-80 transition-colors ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          {item.content}
        </button>
      ))}
    </div>
  );
}

// 708-709. Infinite Scroll & Paginated Lists would require complex state management

// 710. Key-Value List
export function KeyValueList({
  items
}: {
  items: Array<{ key: string; value: string | ReactNode }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`flex items-center justify-between px-4 py-3 ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
            {item.key}
          </span>
          <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// 711. Definition List
export function DefinitionList({
  items
}: {
  items: Array<{ term: string; definition: string }>;
}) {
  return (
    <dl className="space-y-4">
      {items.map((item, idx) => (
        <div key={idx}>
          <dt className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
            {item.term}
          </dt>
          <dd className="text-sm ml-4" style={{ color: 'var(--tassir-text-secondary)' }}>
            {item.definition}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// 712. Metadata List
export function MetadataList({
  metadata
}: {
  metadata: Record<string, string | number>;
}) {
  return (
    <div className="space-y-2">
      {Object.entries(metadata).map(([key, value]) => (
        <div key={key} className="flex items-start justify-between">
          <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {key}:
          </span>
          <span className="text-xs text-right" style={{ color: 'var(--tassir-text-secondary)' }}>
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

// 713. Attribute List
export function AttributeList({
  attributes
}: {
  attributes: Array<{ name: string; value: string; type?: 'text' | 'badge' | 'status' }>;
}) {
  return (
    <div className="space-y-3">
      {attributes.map((attr, idx) => (
        <div key={idx} className="flex items-center justify-between">
          <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
            {attr.name}
          </span>
          {attr.type === 'badge' ? (
            <span
              className="px-2 py-0.5 rounded text-xs"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              {attr.value}
            </span>
          ) : (
            <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              {attr.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

// 714. Activity Feed
export function ActivityFeed({
  activities = []
}: {
  activities: Array<{
    id: string;
    user: string;
    action: string;
    time: string;
    icon?: ReactNode;
  }>;
}) {
  return (
    <div className="space-y-4">
      {activities.map(activity => (
        <div key={activity.id} className="flex items-start gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--tassir-section)' }}
          >
            {activity.icon || <Activity className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />}
          </div>
          <div className="flex-1">
            <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              <strong>{activity.user}</strong> {activity.action}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--tassir-text-muted)' }}>
              {activity.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// 715. System Event Feed
export function SystemEventFeed({
  events
}: {
  events: Array<{
    id: string;
    event: string;
    severity: 'info' | 'warning' | 'error' | 'success';
    time: string;
  }>;
}) {
  const severityStyles = {
    info: { icon: Info, color: 'var(--tassir-purple)' },
    warning: { icon: AlertTriangle, color: 'var(--tassir-warning)' },
    error: { icon: AlertCircle, color: 'var(--tassir-error)' },
    success: { icon: CheckCircle, color: 'var(--tassir-success)' }
  };

  return (
    <div className="space-y-3">
      {events.map(event => {
        const style = severityStyles[event.severity] || severityStyles.info;
        const Icon = style.icon;
        
        return (
          <div
            key={event.id}
            className="flex items-start gap-3 p-3 rounded-lg"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)'
            }}
          >
            <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: style.color }} />
            <div className="flex-1">
              <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
                {event.event}
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--tassir-text-muted)' }}>
                {event.time}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 716. User Activity Log
export function UserActivityLog({
  activities
}: {
  activities: Array<{
    id: string;
    user: string;
    action: string;
    resource: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {activities.map((activity, idx) => (
        <div
          key={activity.id}
          className={`px-4 py-3 ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-start justify-between mb-1">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {activity.user}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {activity.timestamp}
            </span>
          </div>
          <p className="text-sm ml-6" style={{ color: 'var(--tassir-text-secondary)' }}>
            {activity.action} <strong>{activity.resource}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}

// 717. Audit Log
export function AuditLog({
  entries = []
}: {
  entries: Array<{
    id: string;
    timestamp: string;
    user: string;
    action: string;
    details: string;
    ip?: string;
  }>;
}) {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {entries.map((entry, idx) => (
        <div
          key={entry.id}
          className={`px-4 py-3 ${idx > 0 ? 'border-t' : ''}`}
          style={{
            background: 'white',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {entry.user}
              </span>
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-muted)' }}>
                {entry.action}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {entry.timestamp}
            </span>
          </div>
          <p className="text-sm mb-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            {entry.details}
          </p>
          {entry.ip && (
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              IP: {entry.ip}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// 718-720. History Logs
export function ChangeHistoryLog({
  changes
}: {
  changes: Array<{
    id: string;
    field: string;
    before: string;
    after: string;
    user: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-3">
      {changes.map(change => (
        <div
          key={change.id}
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {change.field}
            </span>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {change.timestamp}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs line-through" style={{ color: 'var(--tassir-text-muted)' }}>
              {change.before}
            </span>
            <span className="text-xs">→</span>
            <span className="text-xs" style={{ color: 'var(--tassir-navy)' }}>
              {change.after}
            </span>
          </div>
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            by {change.user}
          </p>
        </div>
      ))}
    </div>
  );
}

export function VersionHistoryList({
  versions
}: {
  versions: Array<{
    id: string;
    version: string;
    user: string;
    timestamp: string;
    changes: string;
  }>;
}) {
  return (
    <div className="space-y-3">
      {versions.map((v, idx) => (
        <div
          key={v.id}
          className="flex items-start gap-4 p-3 rounded-lg"
          style={{
            background: idx === 0 ? 'rgba(15, 29, 74, 0.05)' : 'white',
            border: `1px solid ${idx === 0 ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`
          }}
        >
          <div
            className="w-16 h-16 rounded flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--tassir-section)' }}
          >
            <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
              v{v.version}
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {v.user}
              </span>
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {v.timestamp}
              </span>
            </div>
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {v.changes}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// 721-726. Error, Warning, Info, Security, Access, Login Logs
export function ErrorLog({
  errors = []
}: {
  errors: Array<{
    id: string;
    message: string;
    code?: string;
    timestamp: string;
    stack?: string;
  }>;
}) {
  return (
    <div className="space-y-2">
      {errors.map(error => (
        <div
          key={error.id}
          className="p-3 rounded-lg"
          style={{
            background: 'rgba(239, 68, 68, 0.05)',
            border: '1px solid var(--tassir-error)'
          }}
        >
          <div className="flex items-start gap-2 mb-1">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm" style={{ color: 'var(--tassir-error)', fontWeight: 500 }}>
                  {error.message}
                </span>
                <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {error.timestamp}
                </span>
              </div>
              {error.code && (
                <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  Code: {error.code}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WarningLog({
  warnings
}: {
  warnings: Array<{
    id: string;
    message: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-2">
      {warnings.map(warning => (
        <div
          key={warning.id}
          className="flex items-start gap-2 p-3 rounded-lg"
          style={{
            background: 'rgba(245, 158, 11, 0.05)',
            border: '1px solid var(--tassir-warning)'
          }}
        >
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-warning)' }} />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: 'var(--tassir-warning)' }}>
                {warning.message}
              </span>
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {warning.timestamp}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function InfoLog({
  entries
}: {
  entries: Array<{
    id: string;
    message: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-2">
      {entries.map(entry => (
        <div
          key={entry.id}
          className="flex items-start gap-2 p-3 rounded-lg"
          style={{
            background: 'rgba(66, 0, 166, 0.05)',
            border: '1px solid var(--tassir-purple)'
          }}
        >
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm" style={{ color: 'var(--tassir-purple)' }}>
                {entry.message}
              </span>
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {entry.timestamp}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SecurityLog({
  events
}: {
  events: Array<{
    id: string;
    event: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    user: string;
    timestamp: string;
  }>;
}) {
  const severityColors = {
    low: 'var(--tassir-success)',
    medium: 'var(--tassir-warning)',
    high: 'var(--tassir-orange)',
    critical: 'var(--tassir-error)'
  };

  return (
    <div className="space-y-2">
      {events.map(event => (
        <div
          key={event.id}
          className="flex items-start gap-2 p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <Shield className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: severityColors[event.severity] }} />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {event.event}
              </span>
              <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {event.timestamp}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                {event.user}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ background: severityColors[event.severity], color: 'white' }}
              >
                {event.severity}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AccessLog({
  entries
}: {
  entries: Array<{
    id: string;
    user: string;
    resource: string;
    action: string;
    granted: boolean;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-2">
      {entries.map(entry => (
        <div
          key={entry.id}
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {entry.granted ? (
                <CheckCircle className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
              ) : (
                <X className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
              )}
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {entry.user}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {entry.timestamp}
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {entry.action} access to <strong>{entry.resource}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}

export function LoginHistory({
  logins
}: {
  logins: Array<{
    id: string;
    user: string;
    timestamp: string;
    ip: string;
    location?: string;
    success: boolean;
  }>;
}) {
  return (
    <div className="space-y-2">
      {logins.map(login => (
        <div
          key={login.id}
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <LogIn className="w-4 h-4" style={{ color: login.success ? 'var(--tassir-success)' : 'var(--tassir-error)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {login.user}
              </span>
              {!login.success && (
                <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'var(--tassir-error)', color: 'white' }}>
                  Failed
                </span>
              )}
            </div>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {login.timestamp}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            <span>IP: {login.ip}</span>
            {login.location && <span>{login.location}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

// 727-732. Transaction, Workflow, Approval, Rejection, Escalation, Comment Logs
export function TransactionLog({
  transactions
}: {
  transactions: Array<{
    id: string;
    type: string;
    amount?: number;
    status: 'success' | 'pending' | 'failed';
    timestamp: string;
  }>;
}) {
  const statusStyles = {
    success: { icon: CheckCircle, color: 'var(--tassir-success)' },
    pending: { icon: Clock, color: 'var(--tassir-warning)' },
    failed: { icon: AlertCircle, color: 'var(--tassir-error)' }
  };

  return (
    <div className="space-y-2">
      {transactions.map(tx => {
        const style = statusStyles[tx.status];
        const Icon = style.icon;

        return (
          <div
            key={tx.id}
            className="flex items-center justify-between p-3 rounded-lg"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)'
            }}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5" style={{ color: style.color }} />
              <div>
                <p className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {tx.type}
                </p>
                <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {tx.timestamp}
                </p>
              </div>
            </div>
            {tx.amount && (
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                ${tx.amount.toFixed(2)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function WorkflowLog({
  steps
}: {
  steps: Array<{
    id: string;
    name: string;
    status: 'completed' | 'in-progress' | 'pending';
    user?: string;
    timestamp?: string;
  }>;
}) {
  return (
    <div className="space-y-3">
      {steps.map((step, idx) => (
        <div key={step.id} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: step.status === 'completed' ? 'var(--tassir-success)' :
                  step.status === 'in-progress' ? 'var(--tassir-orange)' : 'var(--tassir-section)',
                color: step.status !== 'pending' ? 'white' : 'var(--tassir-text-muted)'
              }}
            >
              {step.status === 'completed' ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-xs">{idx + 1}</span>
              )}
            </div>
            {idx < steps.length - 1 && (
              <div className="w-0.5 h-8" style={{ background: 'var(--tassir-section)' }} />
            )}
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {step.name}
            </p>
            {step.user && step.timestamp && (
              <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                {step.user} • {step.timestamp}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ApprovalHistory({
  approvals
}: {
  approvals: Array<{
    id: string;
    approver: string;
    decision: 'approved' | 'rejected';
    comment?: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-3">
      {approvals.map(approval => (
        <div
          key={approval.id}
          className="p-3 rounded-lg"
          style={{
            background: approval.decision === 'approved' ?
              'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
            border: `1px solid ${approval.decision === 'approved' ? 'var(--tassir-success)' : 'var(--tassir-error)'}`
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            {approval.decision === 'approved' ? (
              <ThumbsUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
            ) : (
              <ThumbsDown className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
            )}
            <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {approval.approver}
            </span>
            <span className="text-xs ml-auto" style={{ color: 'var(--tassir-text-muted)' }}>
              {approval.timestamp}
            </span>
          </div>
          {approval.comment && (
            <p className="text-sm ml-6" style={{ color: 'var(--tassir-text-secondary)' }}>
              {approval.comment}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function CommentList({
  comments
}: {
  comments: Array<{
    id: string;
    user: string;
    comment: string;
    timestamp: string;
  }>;
}) {
  return (
    <div className="space-y-3">
      {comments.map(comment => (
        <div
          key={comment.id}
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                {comment.user}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {comment.timestamp}
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {comment.comment}
          </p>
        </div>
      ))}
    </div>
  );
}

// 733-740. Mention, Notification, Alert, Task, Issue, Risk, Dependency, Milestone Lists
export function NotificationList({
  notifications = []
}: {
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
  }>;
}) {
  return (
    <div className="space-y-2">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className="p-3 rounded-lg"
          style={{
            background: notification.read ? 'white' : 'rgba(15, 29, 74, 0.05)',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          <div className="flex items-start gap-2">
            <Bell className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: notification.read ? 'var(--tassir-text-muted)' : 'var(--tassir-navy)' }} />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: notification.read ? 400 : 500 }}>
                  {notification.title}
                </span>
                <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {notification.timestamp}
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                {notification.message}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AlertList({
  alerts
}: {
  alerts: Array<{
    id: string;
    title: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    timestamp: string;
  }>;
}) {
  const severityStyles = {
    critical: { icon: AlertOctagon, color: 'var(--tassir-error)' },
    high: { icon: AlertCircle, color: 'var(--tassir-orange)' },
    medium: { icon: AlertTriangle, color: 'var(--tassir-warning)' },
    low: { icon: Info, color: 'var(--tassir-purple)' }
  };

  return (
    <div className="space-y-2">
      {alerts.map(alert => {
        const style = severityStyles[alert.severity];
        const Icon = style.icon;

        return (
          <div
            key={alert.id}
            className="flex items-center gap-3 p-3 rounded-lg"
            style={{
              background: 'white',
              border: `1px solid ${style.color}`
            }}
          >
            <Icon className="w-5 h-5 flex-shrink-0" style={{ color: style.color }} />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {alert.title}
                </span>
                <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {alert.timestamp}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function TaskList({
  tasks = []
}: {
  tasks: Array<{
    id: string;
    title: string;
    completed: boolean;
    dueDate?: string;
    priority?: 'high' | 'medium' | 'low';
  }>;
}) {
  return (
    <div className="space-y-2">
      {tasks.map(task => (
        <div
          key={task.id}
          className="flex items-center gap-3 p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            opacity: task.completed ? 0.6 : 1
          }}
        >
          <input
            type="checkbox"
            checked={task.completed}
            className="w-4 h-4 rounded"
            style={{ accentColor: 'var(--tassir-navy)' }}
            readOnly
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: 'var(--tassir-navy)' }}>
                {task.title}
              </span>
              {task.priority && (
                <Flag
                  className="w-3 h-3"
                  style={{
                    color: task.priority === 'high' ? 'var(--tassir-error)' :
                      task.priority === 'medium' ? 'var(--tassir-warning)' : 'var(--tassir-text-muted)'
                  }}
                />
              )}
            </div>
            {task.dueDate && (
              <p className="text-xs flex items-center gap-1" style={{ color: 'var(--tassir-text-muted)' }}>
                <Calendar className="w-3 h-3" />
                {task.dueDate}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function RiskList({
  risks
}: {
  risks: Array<{
    id: string;
    title: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    probability: number;
    impact: number;
  }>;
}) {
  const severityColors = {
    critical: 'var(--tassir-error)',
    high: 'var(--tassir-orange)',
    medium: 'var(--tassir-warning)',
    low: 'var(--tassir-success)'
  };

  return (
    <div className="space-y-2">
      {risks.map(risk => (
        <div
          key={risk.id}
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: `1px solid ${severityColors[risk.severity]}`
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {risk.title}
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{ background: severityColors[risk.severity], color: 'white' }}
            >
              {risk.severity}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            <span>Probability: {risk.probability}%</span>
            <span>Impact: {risk.impact}/10</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function MilestoneList({
  milestones
}: {
  milestones: Array<{
    id: string;
    title: string;
    date: string;
    completed: boolean;
  }>;
}) {
  return (
    <div className="space-y-3">
      {milestones.map((milestone, idx) => (
        <div key={milestone.id} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: milestone.completed ? 'var(--tassir-success)' : 'var(--tassir-section)',
                color: milestone.completed ? 'white' : 'var(--tassir-text-muted)'
              }}
            >
              {milestone.completed ? <Check className="w-4 h-4" /> : <Flag className="w-4 h-4" />}
            </div>
            {idx < milestones.length - 1 && (
              <div className="w-0.5 h-8" style={{ background: 'var(--tassir-section)' }} />
            )}
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {milestone.title}
            </p>
            <p className="text-xs flex items-center gap-1" style={{ color: 'var(--tassir-text-muted)' }}>
              <Calendar className="w-3 h-3" />
              {milestone.date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}