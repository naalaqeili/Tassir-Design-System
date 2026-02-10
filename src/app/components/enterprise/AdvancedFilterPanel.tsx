import { useState } from "react";
import { Filter, X, ChevronDown, Search } from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";
import { GlassInput } from "../GlassInput";
import { GlassDropdown } from "../GlassDropdown";

export interface FilterField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'multiselect' | 'date' | 'range' | 'boolean';
  options?: { value: string; label: string }[];
  placeholder?: string;
}

export interface FilterValue {
  fieldId: string;
  value: any;
}

interface AdvancedFilterPanelProps {
  fields: FilterField[];
  activeFilters: FilterValue[];
  onFiltersChange: (filters: FilterValue[]) => void;
  onReset: () => void;
}

export function AdvancedFilterPanel({
  fields,
  activeFilters,
  onFiltersChange,
  onReset
}: AdvancedFilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = (fieldId: string, value: any) => {
    const existing = activeFilters.find(f => f.fieldId === fieldId);
    if (existing) {
      onFiltersChange(
        activeFilters.map(f => (f.fieldId === fieldId ? { ...f, value } : f))
      );
    } else {
      onFiltersChange([...activeFilters, { fieldId, value }]);
    }
  };

  const removeFilter = (fieldId: string) => {
    onFiltersChange(activeFilters.filter(f => f.fieldId !== fieldId));
  };

  const getFilterValue = (fieldId: string) => {
    return activeFilters.find(f => f.fieldId === fieldId)?.value;
  };

  const renderFilterField = (field: FilterField) => {
    const value = getFilterValue(field.id);

    switch (field.type) {
      case 'text':
        return (
          <GlassInput
            placeholder={field.placeholder || `Search ${field.label}`}
            value={value || ''}
            onChange={(e) => updateFilter(field.id, e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        );

      case 'select':
        return (
          <GlassDropdown
            options={field.options || []}
            value={value || ''}
            onChange={(val) => updateFilter(field.id, val)}
            placeholder={field.placeholder || `Select ${field.label}`}
          />
        );

      case 'date':
        return (
          <GlassInput
            type="date"
            value={value || ''}
            onChange={(e) => updateFilter(field.id, e.target.value)}
          />
        );

      case 'boolean':
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={value || false}
              onChange={(e) => updateFilter(field.id, e.target.checked)}
              className="rounded"
              style={{ accentColor: 'var(--tassir-navy)' }}
            />
            <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {field.label}
            </span>
          </label>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Filter Toggle */}
      <div className="flex items-center justify-between mb-4">
        <TassirButton
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {activeFilters.length > 0 && (
            <span
              className="ml-2 px-2 py-0.5 rounded-full text-xs"
              style={{
                background: 'var(--tassir-navy)',
                color: 'white',
                fontWeight: 600,
              }}
            >
              {activeFilters.length}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 ml-2 transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </TassirButton>

        {activeFilters.length > 0 && (
          <TassirButton variant="ghost" size="sm" onClick={onReset}>
            Clear all
          </TassirButton>
        )}
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {activeFilters.map((filter) => {
            const field = fields.find(f => f.id === filter.fieldId);
            if (!field) return null;

            let displayValue = filter.value;
            if (field.type === 'select' && field.options) {
              const option = field.options.find(o => o.value === filter.value);
              displayValue = option?.label || filter.value;
            } else if (field.type === 'boolean') {
              displayValue = filter.value ? 'Yes' : 'No';
            }

            return (
              <div
                key={filter.fieldId}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                style={{
                  background: 'rgba(15, 29, 74, 0.08)',
                }}
              >
                <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {field.label}:
                </span>
                <span
                  className="text-xs"
                  style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}
                >
                  {displayValue}
                </span>
                <button
                  onClick={() => removeFilter(filter.fieldId)}
                  className="hover:opacity-70 transition-opacity"
                >
                  <X className="w-3 h-3" style={{ color: 'var(--tassir-text-muted)' }} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Filter Fields */}
      {isExpanded && (
        <GlassCard className="mb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field) => (
              <div key={field.id}>
                <label
                  className="block text-xs mb-2"
                  style={{
                    color: 'var(--tassir-text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  {field.label}
                </label>
                {renderFilterField(field)}
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
