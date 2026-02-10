import React, { useState, ReactNode } from 'react';
import { 
  ChevronDown, ChevronUp, ChevronsUpDown, GripVertical, Eye, EyeOff,
  Edit, Save, X, MoreVertical, Search, Filter, Download, AlertCircle,
  Loader, ChevronRight, Check, AlertTriangle, Info
} from 'lucide-react';

// 601. Data Table (Basic)
export function DataTable({
  columns,
  data = [],
  className = ''
}: {
  columns: Array<{ key: string; label: string; width?: string }>;
  data: Array<Record<string, any>>;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-lg ${className}`} style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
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

// 602. Data Table (Striped Rows)
export function StripedDataTable({
  columns,
  data = []
}: {
  columns: Array<{ key: string; label: string }>;
  data: Array<Record<string, any>>;
}) {
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="border-t"
              style={{
                background: idx % 2 === 0 ? 'white' : 'var(--tassir-section)',
                borderColor: 'var(--tassir-glass-border)'
              }}
            >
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

// 603. Data Table (Bordered)
export function BorderedDataTable({
  columns,
  data = []
}: {
  columns: Array<{ key: string; label: string }>;
  data: Array<Record<string, any>>;
}) {
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full border-collapse">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th
                key={col.key}
                className="px-4 py-3 text-left text-sm border"
                style={{ color: 'var(--tassir-navy)', fontWeight: 600, borderColor: 'var(--tassir-glass-border)' }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx}>
              {columns.map(col => (
                <td
                  key={col.key}
                  className="px-4 py-3 text-sm border"
                  style={{ color: 'var(--tassir-text-secondary)', borderColor: 'var(--tassir-glass-border)' }}
                >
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

// 604. Data Table (Compact)
export function CompactDataTable({
  columns,
  data = []
}: {
  columns: Array<{ key: string; label: string }>;
  data: Array<Record<string, any>>;
}) {
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th key={col.key} className="px-3 py-2 text-left text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              {columns.map(col => (
                <td key={col.key} className="px-3 py-2 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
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

// 605. Data Table (Dense)
export function DenseDataTable({
  columns,
  data
}: {
  columns: Array<{ key: string; label: string }>;
  data: Array<Record<string, any>>;
}) {
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th key={col.key} className="px-2 py-1.5 text-left text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              {columns.map(col => (
                <td key={col.key} className="px-2 py-1.5 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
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

// 606. Data Table (Responsive)
export function ResponsiveDataTable({
  columns,
  data
}: {
  columns: Array<{ key: string; label: string; priority?: number }>;
  data: Array<Record<string, any>>;
}) {
  return (
    <div className="overflow-auto rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)' }}>
      <table className="w-full min-w-[600px]">
        <thead>
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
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

// 607. Data Table (Sticky Header)
export function StickyHeaderTable({
  columns,
  data,
  maxHeight = '400px'
}: {
  columns: Array<{ key: string; label: string }>;
  data: Array<Record<string, any>>;
  maxHeight?: string;
}) {
  return (
    <div className="overflow-auto rounded-lg" style={{ border: '1px solid var(--tassir-glass-border)', maxHeight }}>
      <table className="w-full">
        <thead className="sticky top-0 z-10">
          <tr style={{ background: 'var(--tassir-section)' }}>
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ background: 'white' }}>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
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

// 608-610. Sticky Columns & Scrollable variations would be similar implementations

// 611. Table Header
export function TableHeader({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr style={{ background: 'var(--tassir-section)' }}>
        {children}
      </tr>
    </thead>
  );
}

// 612. Table Footer
export function TableFooter({ children }: { children: ReactNode }) {
  return (
    <tfoot>
      <tr style={{ background: 'var(--tassir-section)', borderTop: '2px solid var(--tassir-glass-border)' }}>
        {children}
      </tr>
    </tfoot>
  );
}

// 613. Table Row
export function TableRow({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <tr
      onClick={onClick}
      className={`border-t ${onClick ? 'cursor-pointer hover:bg-opacity-50' : ''} ${className}`}
      style={{ borderColor: 'var(--tassir-glass-border)' }}
    >
      {children}
    </tr>
  );
}

// 614. Table Cell
export function TableCell({ children, align = 'left' }: { children: ReactNode; align?: 'left' | 'center' | 'right' }) {
  return (
    <td className={`px-4 py-3 text-sm text-${align}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </td>
  );
}

// 615. Table Caption
export function TableCaption({ text }: { text: string }) {
  return (
    <caption className="text-left px-4 py-3 text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
      {text}
    </caption>
  );
}

// 616. Sortable Column Header
export function SortableColumnHeader({
  label,
  sortDirection,
  onSort
}: {
  label: string;
  sortDirection?: 'asc' | 'desc' | null;
  onSort: () => void;
}) {
  return (
    <th className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      <button
        onClick={onSort}
        className="flex items-center gap-2 hover:opacity-70 transition-opacity"
      >
        {label}
        {sortDirection === 'asc' ? (
          <ChevronUp className="w-4 h-4" />
        ) : sortDirection === 'desc' ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronsUpDown className="w-4 h-4 opacity-30" />
        )}
      </button>
    </th>
  );
}

// 617. Multi-sort Header
export function MultiSortHeader({
  label,
  sortIndex,
  sortDirection,
  onSort
}: {
  label: string;
  sortIndex?: number;
  sortDirection?: 'asc' | 'desc' | null;
  onSort: () => void;
}) {
  return (
    <th className="px-4 py-3 text-left text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
      <button
        onClick={onSort}
        className="flex items-center gap-2 hover:opacity-70 transition-opacity"
      >
        {label}
        {sortIndex !== undefined && (
          <span className="text-xs px-1.5 rounded" style={{ background: 'var(--tassir-navy)', color: 'white' }}>
            {sortIndex + 1}
          </span>
        )}
        {sortDirection === 'asc' ? (
          <ChevronUp className="w-4 h-4" />
        ) : sortDirection === 'desc' ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronsUpDown className="w-4 h-4 opacity-30" />
        )}
      </button>
    </th>
  );
}

// 618. Column Resize Handle
export function ColumnResizeHandle({ onResize }: { onResize: (delta: number) => void }) {
  return (
    <div
      className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-opacity-100 transition-all"
      style={{ background: 'var(--tassir-glass-border)' }}
      onMouseDown={(e) => {
        const startX = e.clientX;
        const onMouseMove = (moveEvent: MouseEvent) => {
          onResize(moveEvent.clientX - startX);
        };
        const onMouseUp = () => {
          document.removeEventListener('mousemove', onMouseMove);
          document.removeEventListener('mouseup', onMouseUp);
        };
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
      }}
    />
  );
}

// 619. Column Reorder Control
export function ColumnReorderControl({ onDragStart }: { onDragStart: () => void }) {
  return (
    <button
      draggable
      onDragStart={onDragStart}
      className="cursor-move p-1 hover:bg-opacity-50 transition-opacity"
    >
      <GripVertical className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
    </button>
  );
}

// 620. Column Visibility Toggle
export function ColumnVisibilityToggle({
  columns,
  visibleColumns,
  onToggle
}: {
  columns: Array<{ key: string; label: string }>;
  visibleColumns: string[];
  onToggle: (key: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        <Eye className="w-4 h-4" />
        Columns
      </button>

      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 p-2 rounded-lg shadow-lg z-50 min-w-[200px]"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          {columns.map(col => (
            <label
              key={col.key}
              className="flex items-center gap-3 px-3 py-2 rounded cursor-pointer hover:bg-opacity-50 transition-colors"
              style={{ background: 'transparent' }}
            >
              <input
                type="checkbox"
                checked={visibleColumns.includes(col.key)}
                onChange={() => onToggle(col.key)}
                className="w-4 h-4 rounded"
                style={{ accentColor: 'var(--tassir-navy)' }}
              />
              <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
                {col.label}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

// 621. Frozen Column (implemented via sticky positioning in CSS)

// 622. Expandable Row
export function ExpandableRow({
  mainContent,
  expandedContent,
  defaultExpanded = false
}: {
  mainContent: ReactNode;
  expandedContent: ReactNode;
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <>
      <tr className="border-t cursor-pointer" style={{ borderColor: 'var(--tassir-glass-border)' }} onClick={() => setIsExpanded(!isExpanded)}>
        <td className="px-4 py-3">
          <button className="p-1">
            <ChevronRight
              className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
              style={{ color: 'var(--tassir-text-secondary)' }}
            />
          </button>
        </td>
        {mainContent}
      </tr>
      {isExpanded && (
        <tr className="border-t" style={{ borderColor: 'var(--tassir-glass-border)', background: 'var(--tassir-section)' }}>
          <td colSpan={100} className="px-12 py-4">
            {expandedContent}
          </td>
        </tr>
      )}
    </>
  );
}

// 623. Row Details Panel
export function RowDetailsPanel({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-3">
      {children}
    </div>
  );
}

// 624. Row Selection (Checkbox)
export function RowSelectionCheckbox({
  checked,
  onChange
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <td className="px-4 py-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded cursor-pointer"
        style={{ accentColor: 'var(--tassir-navy)' }}
        onClick={(e) => e.stopPropagation()}
      />
    </td>
  );
}

// 625. Row Selection (Radio)
export function RowSelectionRadio({
  name,
  checked,
  onChange
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <td className="px-4 py-3">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 cursor-pointer"
        style={{ accentColor: 'var(--tassir-navy)' }}
        onClick={(e) => e.stopPropagation()}
      />
    </td>
  );
}

// 626-630. Row States (Hover, Active, Disabled, Error, Warning)
export function RowHoverState({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t hover:bg-opacity-80 transition-colors" style={{ borderColor: 'var(--tassir-glass-border)', background: 'white' }}>
      {children}
    </tr>
  );
}

export function RowActiveState({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t" style={{ borderColor: 'var(--tassir-navy)', background: 'rgba(15, 29, 74, 0.05)' }}>
      {children}
    </tr>
  );
}

export function RowDisabledState({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t opacity-50" style={{ borderColor: 'var(--tassir-glass-border)', background: 'var(--tassir-section)' }}>
      {children}
    </tr>
  );
}

export function RowErrorState({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t" style={{ borderColor: 'var(--tassir-error)', background: 'rgba(239, 68, 68, 0.05)' }}>
      {children}
    </tr>
  );
}

export function RowWarningState({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t" style={{ borderColor: 'var(--tassir-warning)', background: 'rgba(245, 158, 11, 0.05)' }}>
      {children}
    </tr>
  );
}

// 631. Inline Row Edit
export function InlineRowEdit({
  isEditing,
  onEdit,
  children
}: {
  isEditing: boolean;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <tr className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
      {children}
      <td className="px-4 py-3">
        {!isEditing && (
          <button onClick={onEdit} className="p-1.5 rounded hover:bg-opacity-50 transition-colors" style={{ background: 'var(--tassir-section)' }}>
            <Edit className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
          </button>
        )}
      </td>
    </tr>
  );
}

// 632. Inline Row Save
export function InlineRowSave({ onSave }: { onSave: () => void }) {
  return (
    <button onClick={onSave} className="p-1.5 rounded transition-all" style={{ background: 'var(--tassir-success)', color: 'white' }}>
      <Save className="w-4 h-4" />
    </button>
  );
}

// 633. Inline Row Cancel
export function InlineRowCancel({ onCancel }: { onCancel: () => void }) {
  return (
    <button onClick={onCancel} className="p-1.5 rounded transition-all" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
      <X className="w-4 h-4" />
    </button>
  );
}

// 634. Bulk Row Selection
export function BulkRowSelection({
  totalCount,
  selectedCount,
  onSelectAll,
  onClearAll
}: {
  totalCount: number;
  selectedCount: number;
  onSelectAll: () => void;
  onClearAll: () => void;
}) {
  const allSelected = selectedCount === totalCount;
  const someSelected = selectedCount > 0 && selectedCount < totalCount;

  return (
    <th className="px-4 py-3">
      <input
        type="checkbox"
        checked={allSelected}
        ref={(el) => {
          if (el) el.indeterminate = someSelected;
        }}
        onChange={() => (allSelected ? onClearAll() : onSelectAll())}
        className="w-4 h-4 rounded cursor-pointer"
        style={{ accentColor: 'var(--tassir-navy)' }}
      />
    </th>
  );
}

// 635. Bulk Action Toolbar
export function BulkActionToolbar({
  selectedCount,
  onClear,
  actions
}: {
  selectedCount: number;
  onClear: () => void;
  actions: ReactNode;
}) {
  if (selectedCount === 0) return null;

  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-lg mb-4"
      style={{
        background: 'rgba(15, 29, 74, 0.05)',
        border: '1px solid var(--tassir-navy)'
      }}
    >
      <div className="flex items-center gap-3">
        <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {selectedCount} selected
        </span>
        <button onClick={onClear} className="text-sm hover:underline" style={{ color: 'var(--tassir-text-secondary)' }}>
          Clear
        </button>
      </div>
      <div className="flex items-center gap-2">
        {actions}
      </div>
    </div>
  );
}

// 636. Row Actions Menu
export function RowActionsMenu({
  actions
}: {
  actions: Array<{ label: string; icon?: ReactNode; onClick: () => void; destructive?: boolean }>;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded hover:bg-opacity-50 transition-colors"
          style={{ background: 'var(--tassir-section)' }}
        >
          <MoreVertical className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
        </button>

        {isOpen && (
          <div
            className="absolute right-0 top-full mt-1 py-2 rounded-lg shadow-lg z-50 min-w-[150px]"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)'
            }}
          >
            {actions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => {
                  action.onClick();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-opacity-50 transition-colors"
                style={{
                  color: action.destructive ? 'var(--tassir-error)' : 'var(--tassir-navy)'
                }}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </td>
  );
}

// 637-640. Table States
export function TableEmptyState({ message = 'No data available' }: { message?: string }) {
  return (
    <div className="text-center py-12">
      <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
        {message}
      </p>
    </div>
  );
}

export function TableLoadingState({ message = 'Loading data...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader className="w-8 h-8 mb-3 animate-spin" style={{ color: 'var(--tassir-navy)' }} />
      <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        {message}
      </p>
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div key={rowIdx} className="flex gap-4">
          {Array.from({ length: cols }).map((_, colIdx) => (
            <div
              key={colIdx}
              className="h-8 rounded flex-1 animate-pulse"
              style={{ background: 'var(--tassir-section)' }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function TableErrorState({ error }: { error: string }) {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-lg"
      style={{
        background: 'rgba(239, 68, 68, 0.05)',
        border: '1px solid var(--tassir-error)'
      }}
    >
      <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-error)' }} />
      <div>
        <p className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-error)' }}>
          Error Loading Data
        </p>
        <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
          {error}
        </p>
      </div>
    </div>
  );
}

// 641-642. Table Banners
export function TableWarningBanner({ message }: { message: string }) {
  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg mb-4"
      style={{
        background: 'rgba(245, 158, 11, 0.05)',
        border: '1px solid var(--tassir-warning)'
      }}
    >
      <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-warning)' }} />
      <p className="text-sm" style={{ color: 'var(--tassir-warning)' }}>
        {message}
      </p>
    </div>
  );
}

export function TableInfoBanner({ message }: { message: string }) {
  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg mb-4"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <Info className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
      <p className="text-sm" style={{ color: 'var(--tassir-purple)' }}>
        {message}
      </p>
    </div>
  );
}

// 643. Table Search
export function TableSearch({
  value,
  onChange,
  placeholder = 'Search...'
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--tassir-text-muted)' }} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-4 py-2 rounded-lg text-sm outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      />
    </div>
  );
}

// 644-646. Filter controls
export function TableQuickFilter({
  options,
  value,
  onChange
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {options.map(option => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className="px-3 py-2 rounded-lg text-sm transition-all"
          style={{
            background: value === option.value ? 'var(--tassir-navy)' : 'white',
            border: `1px solid ${value === option.value ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)'}`,
            color: value === option.value ? 'white' : 'var(--tassir-navy)'
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function TableAdvancedFilter({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        color: 'var(--tassir-navy)'
      }}
    >
      <Filter className="w-4 h-4" />
      Advanced Filters
    </button>
  );
}

export function TableClearFilters({ onClear }: { onClear: () => void }) {
  return (
    <button
      onClick={onClear}
      className="text-sm hover:underline"
      style={{ color: 'var(--tassir-text-secondary)' }}
    >
      Clear all filters
    </button>
  );
}

// 647. Table Density Switcher
export function TableDensitySwitcher({
  density,
  onDensityChange
}: {
  density: 'comfortable' | 'compact' | 'dense';
  onDensityChange: (density: 'comfortable' | 'compact' | 'dense') => void;
}) {
  const options = [
    { value: 'comfortable' as const, label: 'Comfortable' },
    { value: 'compact' as const, label: 'Compact' },
    { value: 'dense' as const, label: 'Dense' }
  ];

  return (
    <div className="flex items-center gap-2">
      {options.map(option => (
        <button
          key={option.value}
          onClick={() => onDensityChange(option.value)}
          className="px-3 py-1.5 rounded text-xs transition-all"
          style={{
            background: density === option.value ? 'var(--tassir-navy)' : 'transparent',
            color: density === option.value ? 'white' : 'var(--tassir-text-secondary)'
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// 648. Table Pagination
export function TablePagination({
  currentPage,
  totalPages,
  onPageChange
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: '1px solid var(--tassir-glass-border)' }}>
      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        Page {currentPage} of {totalPages}
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 rounded text-sm transition-all disabled:opacity-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 rounded text-sm transition-all disabled:opacity-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

// 649. Table Page Size Selector
export function TablePageSizeSelector({
  pageSize,
  onPageSizeChange,
  options = [10, 25, 50, 100]
}: {
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  options?: number[];
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        Rows per page:
      </span>
      <select
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
        className="px-3 py-1.5 rounded text-sm outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        {options.map(size => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </div>
  );
}

// 650. Table Export Control
export function TableExportControl({ onExport }: { onExport: (format: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const formats = ['CSV', 'Excel', 'PDF', 'JSON'];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        <Download className="w-4 h-4" />
        Export
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1 py-2 rounded-lg shadow-lg z-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          {formats.map(format => (
            <button
              key={format}
              onClick={() => {
                onExport(format);
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-sm text-left hover:bg-opacity-50 transition-colors"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Export as {format}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}