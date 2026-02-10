import { useState, useMemo } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  ChevronsUpDown, 
  Search,
  Filter,
  Download,
  MoreVertical,
  Eye,
  Edit,
  Trash2
} from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";
import { GlassInput } from "../GlassInput";

export interface DataTableColumn<T = any> {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => React.ReactNode;
}

export interface DataTableAction<T = any> {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick: (row: T) => void;
  variant?: 'default' | 'danger';
}

interface DataTableProps<T = any> {
  columns: DataTableColumn<T>[];
  data: T[];
  actions?: DataTableAction<T>[];
  onRowClick?: (row: T) => void;
  searchable?: boolean;
  filterable?: boolean;
  exportable?: boolean;
  pagination?: {
    pageSize: number;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  actions = [],
  onRowClick,
  searchable = true,
  filterable = true,
  exportable = true,
  pagination,
  selectable = false,
  onSelectionChange
}: DataTableProps<T>) {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [expandedActions, setExpandedActions] = useState<number | null>(null);

  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  const sortedAndFilteredData = useMemo(() => {
    let result = [...data];

    // Search
    if (searchQuery) {
      result = result.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Sort
    if (sortColumn) {
      result.sort((a, b) => {
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        
        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, searchQuery, sortColumn, sortDirection]);

  const handleSelectAll = () => {
    if (selectedRows.size === sortedAndFilteredData.length) {
      setSelectedRows(new Set());
      onSelectionChange?.([]);
    } else {
      const allIndices = new Set(sortedAndFilteredData.map((_, i) => i));
      setSelectedRows(allIndices);
      onSelectionChange?.(sortedAndFilteredData);
    }
  };

  const handleSelectRow = (index: number) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedRows(newSelected);
    
    const selectedData = Array.from(newSelected).map(i => sortedAndFilteredData[i]);
    onSelectionChange?.(selectedData);
  };

  return (
    <GlassCard className="overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b flex items-center justify-between gap-4 flex-wrap" style={{ borderColor: 'var(--tassir-glass-border)' }}>
        <div className="flex items-center gap-3 flex-1 min-w-[300px]">
          {searchable && (
            <div className="flex-1 max-w-md">
              <GlassInput
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>
          )}
          
          {selectable && selectedRows.size > 0 && (
            <div 
              className="text-sm px-3 py-1.5 rounded-lg"
              style={{ 
                background: 'rgba(15, 29, 74, 0.08)',
                color: 'var(--tassir-navy)',
                fontWeight: 500,
              }}
            >
              {selectedRows.size} selected
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {filterable && (
            <TassirButton variant="ghost" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </TassirButton>
          )}
          {exportable && (
            <TassirButton variant="ghost" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </TassirButton>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: 'rgba(15, 29, 74, 0.03)' }}>
              {selectable && (
                <th className="px-4 py-3 text-left" style={{ width: '48px' }}>
                  <input
                    type="checkbox"
                    checked={selectedRows.size === sortedAndFilteredData.length && sortedAndFilteredData.length > 0}
                    onChange={handleSelectAll}
                    className="rounded"
                    style={{ accentColor: 'var(--tassir-navy)' }}
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-left text-xs uppercase tracking-wider"
                  style={{ 
                    color: 'var(--tassir-text-muted)',
                    fontWeight: 600,
                    width: column.width,
                    textAlign: column.align || 'left',
                  }}
                >
                  {column.sortable ? (
                    <button
                      onClick={() => handleSort(column.key)}
                      className="flex items-center gap-2 hover:opacity-70 transition-opacity"
                    >
                      {column.label}
                      {sortColumn === column.key ? (
                        sortDirection === 'asc' ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )
                      ) : (
                        <ChevronsUpDown className="w-4 h-4 opacity-40" />
                      )}
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
              {actions.length > 0 && (
                <th className="px-4 py-3 text-right" style={{ width: '80px' }}>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {sortedAndFilteredData.map((row, index) => (
              <tr
                key={index}
                onClick={() => onRowClick?.(row)}
                className={`border-t transition-colors ${onRowClick ? 'cursor-pointer hover:bg-opacity-50' : ''}`}
                style={{ 
                  borderColor: 'var(--tassir-glass-border)',
                  background: selectedRows.has(index) ? 'rgba(15, 29, 74, 0.05)' : 'transparent'
                }}
              >
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(index)}
                      onChange={() => handleSelectRow(index)}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded"
                      style={{ accentColor: 'var(--tassir-navy)' }}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-3 text-sm"
                    style={{ 
                      color: 'var(--tassir-text-secondary)',
                      textAlign: column.align || 'left',
                    }}
                  >
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-4 py-3 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedActions(expandedActions === index ? null : index);
                        }}
                        className="p-1.5 rounded-lg hover:bg-opacity-80 transition-colors"
                        style={{ background: 'rgba(15, 29, 74, 0.05)' }}
                      >
                        <MoreVertical className="w-4 h-4" style={{ color: 'var(--tassir-text-secondary)' }} />
                      </button>
                      
                      {expandedActions === index && (
                        <div 
                          className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl z-50 overflow-hidden"
                          style={{
                            background: 'rgba(255, 255, 255, 0.98)',
                            border: '1px solid var(--tassir-glass-border)',
                          }}
                        >
                          {actions.map((action, actionIndex) => {
                            const Icon = action.icon;
                            return (
                              <button
                                key={actionIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  action.onClick(row);
                                  setExpandedActions(null);
                                }}
                                className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-3 hover:bg-opacity-50 transition-colors"
                                style={{
                                  color: action.variant === 'danger' ? '#dc2626' : 'var(--tassir-text-secondary)',
                                  background: 'transparent',
                                }}
                              >
                                {Icon && <Icon className="w-4 h-4" />}
                                {action.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div 
          className="px-4 py-3 border-t flex items-center justify-between"
          style={{ borderColor: 'var(--tassir-glass-border)' }}
        >
          <div className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
            Page {pagination.currentPage} of {pagination.totalPages}
          </div>
          <div className="flex items-center gap-2">
            <TassirButton
              variant="ghost"
              size="sm"
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
            >
              Previous
            </TassirButton>
            <TassirButton
              variant="ghost"
              size="sm"
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
            >
              Next
            </TassirButton>
          </div>
        </div>
      )}
    </GlassCard>
  );
}
