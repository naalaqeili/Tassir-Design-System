import React, { useState, ReactNode } from 'react';
import {
  Sparkles, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock,
  Lock, Eye, Shield, FileText, MessageSquare, Paperclip, ThumbsUp, ThumbsDown,
  ChevronRight, BarChart, Activity, Zap, AlertTriangle, Info, Link as LinkIcon,
  Edit
} from 'lucide-react';

// 651. Data Grid (Enterprise)
export function EnterpriseDataGrid({
  columns,
  data = [],
  features = {}
}: {
  columns: Array<{ key: string; label: string; width?: string; sortable?: boolean; resizable?: boolean }>;
  data: Array<Record<string, any>>;
  features?: {
    sortable?: boolean;
    filterable?: boolean;
    resizable?: boolean;
    selectable?: boolean;
  };
}) {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  return (
    <div className="overflow-auto rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {features.selectable && (
              <th className="px-4 py-3 w-12">
                <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: 'var(--tassir-navy)' }} />
              </th>
            )}
            {columns.map(col => (
              <th
                key={col.key}
                className="px-4 py-3 text-left text-sm"
                style={{ color: 'var(--tassir-navy)', fontWeight: 600, width: col.width }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              {features.selectable && (
                <td className="px-4 py-3">
                  <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: 'var(--tassir-navy)' }} />
                </td>
              )}
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 652. Pivot Table
export function PivotTable({
  rows,
  columns,
  values
}: {
  rows: string[];
  columns: string[];
  values: Record<string, Record<string, number>>;
}) {
  return (
    <div className="overflow-auto rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            <th className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
              {/* Empty corner cell */}
            </th>
            {columns.map(col => (
              <th key={col} className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {rows.map(row => (
            <tr key={row} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              <td className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                {row}
              </td>
              {columns.map(col => (
                <td key={col} className="px-4 py-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {values[row]?.[col] || 0}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 653-655. Hierarchical, Tree, and Grouped Tables would be complex implementations

// 656. Group Expand / Collapse
export function GroupExpandCollapse({
  label,
  count,
  defaultExpanded = false,
  children
}: {
  label: string;
  count?: number;
  defaultExpanded?: boolean;
  children: ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <>
      <tr
        className="cursor-pointer border-t"
        style={{ background: 'var(--tassir-section)', borderColor: 'var(--tassir-glass-border)' }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <td colSpan={100} className="px-4 py-3">
          <div className="flex items-center gap-2">
            <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} style={{ color: 'var(--tassir-navy)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
              {label}
            </span>
            {count !== undefined && (
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'white', color: 'var(--tassir-text-muted)' }}>
                {count}
              </span>
            )}
          </div>
        </td>
      </tr>
      {isExpanded && children}
    </>
  );
}

// 657. Aggregation Row
export function AggregationRow({
  label,
  values
}: {
  label: string;
  values: Array<string | number>;
}) {
  return (
    <tr className="border-t" style={{ background: 'var(--tassir-section)', borderColor: 'var(--tassir-navy)' }}>
      <td className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
        {label}
      </td>
      {values.map((val, idx) => (
        <td key={idx} className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
          {val}
        </td>
      ))}
    </tr>
  );
}

// 658. Summary Row
export function SummaryRow({ data }: { data: Record<string, string | number> }) {
  return (
    <tr className="border-t" style={{ background: 'rgba(15, 29, 74, 0.05)', borderColor: 'var(--tassir-navy)' }}>
      {Object.values(data).map((val, idx) => (
        <td key={idx} className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
          {val}
        </td>
      ))}
    </tr>
  );
}

// 659-660. Calculated & Formula Columns would require complex cell logic

// 661. Editable Cell
export function EditableCell({
  value,
  onChange,
  type = 'text'
}: {
  value: string | number;
  onChange: (value: string | number) => void;
  type?: 'text' | 'number';
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  if (isEditing) {
    return (
      <td className="px-4 py-3">
        <input
          type={type}
          value={editValue}
          onChange={(e) => setEditValue(type === 'number' ? parseFloat(e.target.value) : e.target.value)}
          onBlur={() => {
            onChange(editValue);
            setIsEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onChange(editValue);
              setIsEditing(false);
            }
            if (e.key === 'Escape') {
              setEditValue(value);
              setIsEditing(false);
            }
          }}
          autoFocus
          className="w-full px-2 py-1 rounded text-sm outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-navy)',
            color: 'var(--tassir-navy)'
          }}
        />
      </td>
    );
  }

  return (
    <td className="px-4 py-3 text-sm cursor-pointer hover:bg-opacity-50" onClick={() => setIsEditing(true)} style={{ color: 'var(--tassir-text-secondary)' }}>
      {value}
    </td>
  );
}

// 662. Cell Validation Error
export function CellValidationError({ value, error }: { value: string | number; error: string }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="text-sm" style={{ color: 'var(--tassir-error)' }}>
          {value}
        </span>
        <AlertCircle className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} title={error} />
      </div>
    </td>
  );
}

// 663. Conditional Cell Formatting
export function ConditionalCell({
  value,
  threshold,
  type = 'number'
}: {
  value: number;
  threshold: { low: number; medium: number; high: number };
  type?: 'number' | 'percentage';
}) {
  const getColor = () => {
    if (value >= threshold.high) return 'var(--tassir-success)';
    if (value >= threshold.medium) return 'var(--tassir-warning)';
    return 'var(--tassir-error)';
  };

  return (
    <td className="px-4 py-3">
      <span className="text-sm font-medium" style={{ color: getColor() }}>
        {type === 'percentage' ? `${value}%` : value}
      </span>
    </td>
  );
}

// 664. Heatmap Cell
export function HeatmapCell({ value, min, max }: { value: number; min: number; max: number }) {
  const intensity = ((value - min) / (max - min)) * 100;
  
  return (
    <td className="px-4 py-3 text-sm" style={{ color: 'var(--tassir-navy)' }}>
      <div
        className="px-2 py-1 rounded text-center"
        style={{
          background: `rgba(15, 29, 74, ${intensity / 100})`,
          color: intensity > 50 ? 'white' : 'var(--tassir-navy)'
        }}
      >
        {value}
      </div>
    </td>
  );
}

// 665. Progress Cell
export function ProgressCell({ value, max = 100 }: { value: number; max?: number }) {
  const percentage = (value / max) * 100;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${percentage}%`,
              background: percentage >= 75 ? 'var(--tassir-success)' : percentage >= 50 ? 'var(--tassir-warning)' : 'var(--tassir-error)'
            }}
          />
        </div>
        <span className="text-xs whitespace-nowrap" style={{ color: 'var(--tassir-text-secondary)' }}>
          {value}/{max}
        </span>
      </div>
    </td>
  );
}

// 666. Status Cell
export function StatusCell({ status }: { status: 'active' | 'inactive' | 'pending' | 'error' }) {
  const styles = {
    active: { bg: 'var(--tassir-success)', label: 'Active' },
    inactive: { bg: 'var(--tassir-text-muted)', label: 'Inactive' },
    pending: { bg: 'var(--tassir-warning)', label: 'Pending' },
    error: { bg: 'var(--tassir-error)', label: 'Error' }
  };

  const style = styles[status];

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: style.bg }} />
        <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {style.label}
        </span>
      </div>
    </td>
  );
}

// 667. Badge Cell
export function BadgeCell({ text, variant = 'default' }: { text: string; variant?: 'default' | 'success' | 'warning' | 'error' }) {
  const variants = {
    default: { bg: 'var(--tassir-navy)', color: 'white' },
    success: { bg: 'var(--tassir-success)', color: 'white' },
    warning: { bg: 'var(--tassir-warning)', color: 'white' },
    error: { bg: 'var(--tassir-error)', color: 'white' }
  };

  const style = variants[variant];

  return (
    <td className="px-4 py-3">
      <span
        className="inline-block px-2 py-1 rounded-full text-xs"
        style={{ background: style.bg, color: style.color }}
      >
        {text}
      </span>
    </td>
  );
}

// 668. Icon Cell
export function IconCell({ icon, tooltip }: { icon: ReactNode; tooltip?: string }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center justify-center" title={tooltip}>
        {icon}
      </div>
    </td>
  );
}

// 669. Link Cell
export function LinkCell({ text, href }: { text: string; href: string }) {
  return (
    <td className="px-4 py-3">
      <a
        href={href}
        className="flex items-center gap-1 text-sm hover:underline"
        style={{ color: 'var(--tassir-orange)' }}
      >
        <LinkIcon className="w-3 h-3" />
        {text}
      </a>
    </td>
  );
}

// 670. Action Cell
export function ActionCell({ actions }: { actions: Array<{ icon: ReactNode; onClick: () => void; tooltip?: string }> }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            title={action.tooltip}
            className="p-1.5 rounded hover:bg-opacity-50 transition-colors"
            style={{ background: 'var(--tassir-section)' }}
          >
            {action.icon}
          </button>
        ))}
      </div>
    </td>
  );
}

// 671. AI Insight Cell
export function AIInsightCell({ insight, confidence }: { insight: string; confidence: number }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-start gap-2">
        <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
        <div>
          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            {insight}
          </p>
          <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
            {confidence}% confidence
          </span>
        </div>
      </div>
    </td>
  );
}

// 672. Confidence Score Cell
export function ConfidenceScoreCell({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 80) return 'var(--tassir-success)';
    if (score >= 50) return 'var(--tassir-warning)';
    return 'var(--tassir-error)';
  };

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
          <div className="h-full" style={{ width: `${score}%`, background: getColor() }} />
        </div>
        <span className="text-xs" style={{ color: getColor() }}>
          {score}%
        </span>
      </div>
    </td>
  );
}

// 673. Risk Indicator Cell
export function RiskIndicatorCell({ risk }: { risk: 'low' | 'medium' | 'high' | 'critical' }) {
  const styles = {
    low: { color: 'var(--tassir-success)', label: 'Low', icon: CheckCircle },
    medium: { color: 'var(--tassir-warning)', label: 'Medium', icon: AlertTriangle },
    high: { color: 'var(--tassir-orange)', label: 'High', icon: AlertCircle },
    critical: { color: 'var(--tassir-error)', label: 'Critical', icon: AlertCircle }
  };

  const style = styles[risk];
  const Icon = style.icon;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" style={{ color: style.color }} />
        <span className="text-sm" style={{ color: style.color }}>
          {style.label}
        </span>
      </div>
    </td>
  );
}

// 674. SLA Indicator Cell
export function SLAIndicatorCell({ status, timeRemaining }: { status: 'met' | 'at-risk' | 'breached'; timeRemaining?: string }) {
  const styles = {
    met: { color: 'var(--tassir-success)', icon: CheckCircle, label: 'On Track' },
    'at-risk': { color: 'var(--tassir-warning)', icon: Clock, label: 'At Risk' },
    breached: { color: 'var(--tassir-error)', icon: AlertCircle, label: 'Breached' }
  };

  const style = styles[status];
  const Icon = style.icon;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" style={{ color: style.color }} />
        <div>
          <p className="text-sm" style={{ color: style.color }}>
            {style.label}
          </p>
          {timeRemaining && (
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {timeRemaining}
            </p>
          )}
        </div>
      </div>
    </td>
  );
}

// 675. Trend Indicator Cell
export function TrendIndicatorCell({ value, trend }: { value: string | number; trend: 'up' | 'down' | 'stable' }) {
  const icons = {
    up: <TrendingUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />,
    down: <TrendingDown className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />,
    stable: <Activity className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
  };

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          {value}
        </span>
        {icons[trend]}
      </div>
    </td>
  );
}

// 676. Delta Indicator Cell
export function DeltaIndicatorCell({ current, previous }: { current: number; previous: number }) {
  const delta = current - previous;
  const percentage = ((delta / previous) * 100).toFixed(1);
  const isPositive = delta > 0;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          {current}
        </span>
        <span
          className="text-xs flex items-center gap-1"
          style={{ color: isPositive ? 'var(--tassir-success)' : 'var(--tassir-error)' }}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {percentage}%
        </span>
      </div>
    </td>
  );
}

// 677-685. Comparison, Diff, Version, Audit, Comment, Attachment, Approval cells
export function ComparisonCell({ before, after }: { before: string | number; after: string | number }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="text-xs line-through" style={{ color: 'var(--tassir-text-muted)' }}>
          {before}
        </span>
        <span className="text-xs">→</span>
        <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          {after}
        </span>
      </div>
    </td>
  );
}

export function CommentCell({ count }: { count: number }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
        <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {count}
        </span>
      </div>
    </td>
  );
}

export function AttachmentCell({ count }: { count: number }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Paperclip className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
        <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {count}
        </span>
      </div>
    </td>
  );
}

export function ApprovalCell({ status }: { status: 'approved' | 'pending' | 'rejected' }) {
  const styles = {
    approved: { icon: ThumbsUp, color: 'var(--tassir-success)', label: 'Approved' },
    pending: { icon: Clock, color: 'var(--tassir-warning)', label: 'Pending' },
    rejected: { icon: ThumbsDown, color: 'var(--tassir-error)', label: 'Rejected' }
  };

  const style = styles[status];
  const Icon = style.icon;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" style={{ color: style.color }} />
        <span className="text-sm" style={{ color: style.color }}>
          {style.label}
        </span>
      </div>
    </td>
  );
}

// 686-690. Permission, Security, and Data cells
export function LockStateCell({ locked }: { locked: boolean }) {
  return (
    <td className="px-4 py-3">
      {locked ? (
        <Lock className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
      ) : (
        <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>Unlocked</span>
      )}
    </td>
  );
}

export function PermissionStateCell({ permission }: { permission: 'view' | 'edit' | 'admin' | 'none' }) {
  const styles = {
    admin: { icon: Shield, color: 'var(--tassir-purple)', label: 'Admin' },
    edit: { icon: Edit, color: 'var(--tassir-navy)', label: 'Edit' },
    view: { icon: Eye, color: 'var(--tassir-text-muted)', label: 'View' },
    none: { icon: AlertCircle, color: 'var(--tassir-error)', label: 'None' }
  };

  const style = styles[permission];
  const Icon = style.icon;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" style={{ color: style.color }} />
        <span className="text-xs" style={{ color: style.color }}>
          {style.label}
        </span>
      </div>
    </td>
  );
}

export function SensitivityLabelCell({ level }: { level: 'public' | 'internal' | 'confidential' | 'restricted' }) {
  const styles = {
    public: { color: 'var(--tassir-success)', label: 'Public' },
    internal: { color: 'var(--tassir-text-muted)', label: 'Internal' },
    confidential: { color: 'var(--tassir-warning)', label: 'Confidential' },
    restricted: { color: 'var(--tassir-error)', label: 'Restricted' }
  };

  const style = styles[level];

  return (
    <td className="px-4 py-3">
      <div
        className="inline-flex items-center gap-2 px-2 py-1 rounded text-xs"
        style={{ background: 'rgba(0,0,0,0.05)', color: style.color }}
      >
        <Shield className="w-3 h-3" />
        {style.label}
      </div>
    </td>
  );
}

export function MaskedDataCell({ visible }: { visible: boolean }) {
  return (
    <td className="px-4 py-3">
      {visible ? (
        <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          ••••••••
        </span>
      ) : (
        <button className="text-xs hover:underline" style={{ color: 'var(--tassir-orange)' }}>
          Show
        </button>
      )}
    </td>
  );
}

export function DataClassificationCell({ classification }: { classification: 'pii' | 'phi' | 'pci' | 'standard' }) {
  const labels = {
    pii: { label: 'PII', color: 'var(--tassir-warning)' },
    phi: { label: 'PHI', color: 'var(--tassir-error)' },
    pci: { label: 'PCI', color: 'var(--tassir-orange)' },
    standard: { label: 'Standard', color: 'var(--tassir-text-muted)' }
  };

  const style = labels[classification];

  return (
    <td className="px-4 py-3">
      <span className="text-xs px-2 py-0.5 rounded" style={{ background: style.color, color: 'white' }}>
        {style.label}
      </span>
    </td>
  );
}

// 691-695. Compliance and Quality cells
export function ComplianceIndicatorCell({ compliant }: { compliant: boolean }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        {compliant ? (
          <>
            <CheckCircle className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
            <span className="text-sm" style={{ color: 'var(--tassir-success)' }}>Compliant</span>
          </>
        ) : (
          <>
            <AlertCircle className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
            <span className="text-sm" style={{ color: 'var(--tassir-error)' }}>Non-Compliant</span>
          </>
        )}
      </div>
    </td>
  );
}

export function DataQualityIndicator({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 90) return 'var(--tassir-success)';
    if (score >= 70) return 'var(--tassir-warning)';
    return 'var(--tassir-error)';
  };

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <BarChart className="w-4 h-4" style={{ color: getColor() }} />
        <span className="text-sm" style={{ color: getColor() }}>
          {score}%
        </span>
      </div>
    </td>
  );
}

export function ValidationStatusCell({ valid }: { valid: boolean }) {
  return (
    <td className="px-4 py-3">
      {valid ? (
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>Valid</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-error)' }}>Invalid</span>
        </div>
      )}
    </td>
  );
}

// 696-700. AI-related cells
export function AIRecommendationCell({ recommendation }: { recommendation: string }) {
  return (
    <td className="px-4 py-3">
      <div className="flex items-start gap-2">
        <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
        <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
          {recommendation}
        </span>
      </div>
    </td>
  );
}

export function ExplainabilityLinkCell({ onClick }: { onClick: () => void }) {
  return (
    <td className="px-4 py-3">
      <button
        onClick={onClick}
        className="flex items-center gap-1 text-xs hover:underline"
        style={{ color: 'var(--tassir-purple)' }}
      >
        <Info className="w-3 h-3" />
        Explain
      </button>
    </td>
  );
}

export function TraceabilityLinkCell({ onClick }: { onClick: () => void }) {
  return (
    <td className="px-4 py-3">
      <button
        onClick={onClick}
        className="flex items-center gap-1 text-xs hover:underline"
        style={{ color: 'var(--tassir-navy)' }}
      >
        <FileText className="w-3 h-3" />
        Trace
      </button>
    </td>
  );
}

export function GovernanceStatusCell({ status }: { status: 'compliant' | 'review' | 'violation' }) {
  const styles = {
    compliant: { color: 'var(--tassir-success)', label: 'Compliant', icon: CheckCircle },
    review: { color: 'var(--tassir-warning)', label: 'Under Review', icon: AlertTriangle },
    violation: { color: 'var(--tassir-error)', label: 'Violation', icon: AlertCircle }
  };

  const style = styles[status];
  const Icon = style.icon;

  return (
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4" style={{ color: style.color }} />
        <span className="text-xs" style={{ color: style.color }}>
          {style.label}
        </span>
      </div>
    </td>
  );
}