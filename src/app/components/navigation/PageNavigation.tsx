import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Home, Check, Circle } from 'lucide-react';
import { Link } from 'react-router';

// 31. Page Header
export function PageHeader({ 
  title,
  subtitle,
  actions,
  breadcrumbs
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}) {
  return (
    <div className="mb-6">
      {breadcrumbs && <GlobalBreadcrumbs items={breadcrumbs} />}
      <div className="flex items-start justify-between mt-4">
        <div>
          <h1 className="text-2xl mb-1" style={{ color: 'var(--tassir-navy)' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>
    </div>
  );
}

// 32. Page Subheader
export function PageSubheader({ 
  title,
  description,
  actions 
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-4 px-6 rounded-lg mb-6" 
      style={{ background: 'var(--tassir-section)', border: '1px solid var(--tassir-glass-border)' }}
    >
      <div>
        <h2 className="text-lg mb-0.5" style={{ color: 'var(--tassir-navy)' }}>
          {title}
        </h2>
        {description && (
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {description}
          </p>
        )}
      </div>
      {actions}
    </div>
  );
}

// 33. Page Actions Bar
export function PageActionsBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 px-6 rounded-lg mb-6 sticky top-20 z-40"
      style={{ 
        background: 'rgba(255, 255, 255, 0.95)',
        border: '1px solid var(--tassir-glass-border)',
        backdropFilter: 'blur(12px)'
      }}
    >
      {children}
    </div>
  );
}

// 35. Page Tabs
export function PageTabs({ 
  tabs,
  activeTab,
  onChange
}: {
  tabs: Array<{ id: string; label: string; count?: number; icon?: React.ReactNode }>;
  activeTab: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 mb-6 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className="flex items-center gap-2 px-6 py-3 transition-all relative"
          style={{
            color: activeTab === tab.id ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
            fontWeight: activeTab === tab.id ? 500 : 400
          }}
        >
          {tab.icon}
          <span>{tab.label}</span>
          {tab.count !== undefined && (
            <span 
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: activeTab === tab.id ? 'var(--tassir-navy)' : 'var(--tassir-section)',
                color: activeTab === tab.id ? 'white' : 'var(--tassir-text-secondary)'
              }}
            >
              {tab.count}
            </span>
          )}
          {activeTab === tab.id && (
            <div 
              className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ background: 'var(--tassir-orange)' }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

// 37. Vertical Tabs
export function VerticalTabs({ 
  tabs,
  activeTab,
  onChange
}: {
  tabs: Array<{ id: string; label: string; icon?: React.ReactNode; description?: string }>;
  activeTab: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="space-y-1">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className="w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-all text-left"
          style={{
            background: activeTab === tab.id ? 'var(--tassir-navy)' : 'transparent',
            color: activeTab === tab.id ? 'white' : 'var(--tassir-navy)',
            border: '1px solid',
            borderColor: activeTab === tab.id ? 'var(--tassir-navy)' : 'transparent'
          }}
        >
          {tab.icon && <div className="mt-0.5">{tab.icon}</div>}
          <div className="flex-1">
            <div className="text-sm font-medium mb-0.5">{tab.label}</div>
            {tab.description && (
              <p 
                className="text-xs"
                style={{ 
                  color: activeTab === tab.id ? 'rgba(255, 255, 255, 0.8)' : 'var(--tassir-text-secondary)' 
                }}
              >
                {tab.description}
              </p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

// 41. Breadcrumb Trail / Global Breadcrumbs
export function GlobalBreadcrumbs({ 
  items 
}: {
  items: Array<{ label: string; href?: string; icon?: React.ReactNode }>;
}) {
  return (
    <nav className="flex items-center gap-2 text-sm">
      <Home className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
          {item.href ? (
            <Link 
              to={item.href}
              className="hover:underline transition-colors"
              style={{ color: 'var(--tassir-text-secondary)' }}
            >
              {item.label}
            </Link>
          ) : (
            <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

// 44. In-page TOC (Table of Contents)
export function InPageTOC({ 
  sections,
  activeSection
}: {
  sections: Array<{ id: string; title: string; level?: number }>;
  activeSection?: string;
}) {
  return (
    <nav className="sticky top-24 glass-panel p-4 rounded-lg">
      <h4 className="text-sm mb-3" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
        On This Page
      </h4>
      <div className="space-y-1">
        {sections.map(section => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="block py-1.5 text-sm transition-colors"
            style={{
              paddingLeft: `${(section.level || 1) * 12}px`,
              color: activeSection === section.id ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
              fontWeight: activeSection === section.id ? 500 : 400
            }}
          >
            {section.title}
          </a>
        ))}
      </div>
    </nav>
  );
}

// 47. Step Navigation
export function StepNavigation({ 
  steps,
  currentStep,
  onStepClick
}: {
  steps: Array<{ id: string; label: string; status?: 'completed' | 'current' | 'upcoming' }>;
  currentStep: string;
  onStepClick?: (id: string) => void;
}) {
  return (
    <nav className="flex items-center justify-between mb-8">
      {steps.map((step, index) => {
        const isCurrent = step.id === currentStep;
        const currentIndex = steps.findIndex(s => s.id === currentStep);
        const stepIndex = steps.findIndex(s => s.id === step.id);
        const isCompleted = stepIndex < currentIndex;
        const isUpcoming = stepIndex > currentIndex;

        return (
          <div key={step.id} className="flex items-center flex-1">
            <button
              onClick={() => onStepClick?.(step.id)}
              disabled={isUpcoming}
              className="flex flex-col items-center gap-2 flex-1 group"
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: isCompleted 
                    ? 'var(--tassir-success)' 
                    : isCurrent 
                      ? 'var(--tassir-navy)' 
                      : 'var(--tassir-section)',
                  color: isCompleted || isCurrent ? 'white' : 'var(--tassir-text-muted)',
                  border: isCurrent ? '2px solid var(--tassir-orange)' : 'none'
                }}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              <span 
                className="text-xs text-center"
                style={{
                  color: isCurrent ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
                  fontWeight: isCurrent ? 500 : 400
                }}
              >
                {step.label}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div 
                className="flex-1 h-0.5 mx-2"
                style={{
                  background: isCompleted ? 'var(--tassir-success)' : 'var(--tassir-section)'
                }}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

// 48. Wizard Navigation
export function WizardNavigation({ 
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  onCancel,
  nextLabel = "Next",
  prevLabel = "Previous",
  canGoNext = true,
  canGoPrev = true
}: {
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onPrev?: () => void;
  onCancel?: () => void;
  nextLabel?: string;
  prevLabel?: string;
  canGoNext?: boolean;
  canGoPrev?: boolean;
}) {
  return (
    <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
      <div className="flex items-center gap-3">
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg transition-colors"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Cancel
          </button>
        )}
        {canGoPrev && onPrev && (
          <button
            onClick={onPrev}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          >
            <ChevronLeft className="w-4 h-4" />
            {prevLabel}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full transition-all"
            style={{
              background: i < currentStep 
                ? 'var(--tassir-success)' 
                : i === currentStep 
                  ? 'var(--tassir-navy)' 
                  : 'var(--tassir-section)'
            }}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="flex items-center gap-2 px-6 py-2 text-sm rounded-lg transition-all disabled:opacity-50"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        {nextLabel}
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// 49. Progress Navigation
export function ProgressNavigation({ 
  progress,
  label,
  showPercentage = true
}: {
  progress: number;
  label?: string;
  showPercentage?: boolean;
}) {
  return (
    <div className="mb-6">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {Math.round(progress)}%
            </span>
          )}
        </div>
      )}
      <div 
        className="h-2 rounded-full overflow-hidden"
        style={{ background: 'var(--tassir-section)' }}
      >
        <div 
          className="h-full transition-all duration-300 rounded-full"
          style={{ 
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--tassir-navy), var(--tassir-orange))'
          }}
        />
      </div>
    </div>
  );
}

// 55. Sticky Section Header
export function StickySectionHeader({ 
  title,
  actions 
}: {
  title: string;
  actions?: React.ReactNode;
}) {
  return (
    <div 
      className="sticky top-20 z-30 flex items-center justify-between py-3 px-6 rounded-lg mb-4"
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        border: '1px solid var(--tassir-glass-border)',
        backdropFilter: 'blur(20px)'
      }}
    >
      <h3 style={{ color: 'var(--tassir-navy)' }}>{title}</h3>
      {actions}
    </div>
  );
}

// 56. Jump Links
export function JumpLinks({ 
  links 
}: {
  links: Array<{ id: string; label: string; icon?: React.ReactNode }>;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {links.map(link => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          {link.icon}
          {link.label}
        </a>
      ))}
    </div>
  );
}

// Pagination Controls
export function PaginationControls({ 
  currentPage,
  totalPages,
  onPageChange
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 text-sm rounded-lg transition-all disabled:opacity-50"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      
      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
        let pageNum;
        if (totalPages <= 5) {
          pageNum = i + 1;
        } else if (currentPage <= 3) {
          pageNum = i + 1;
        } else if (currentPage >= totalPages - 2) {
          pageNum = totalPages - 4 + i;
        } else {
          pageNum = currentPage - 2 + i;
        }
        
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className="w-10 h-10 text-sm rounded-lg transition-all"
            style={{
              background: currentPage === pageNum ? 'var(--tassir-navy)' : 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: currentPage === pageNum ? 'white' : 'var(--tassir-navy)',
              fontWeight: currentPage === pageNum ? 500 : 400
            }}
          >
            {pageNum}
          </button>
        );
      })}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 text-sm rounded-lg transition-all disabled:opacity-50"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// Filter Bar
export function FilterBar({ 
  filters,
  onFilterChange
}: {
  filters: Array<{ id: string; label: string; value: string }>;
  onFilterChange: (filterId: string, value: string) => void;
}) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        Filters:
      </span>
      {filters.map(filter => (
        <div key={filter.id} className="flex items-center gap-2">
          <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
            {filter.label}:
          </span>
          <span 
            className="px-3 py-1 text-sm rounded-lg"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          >
            {filter.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// Sort Controls
export function SortControls({ 
  options,
  selectedSort,
  onSortChange
}: {
  options: Array<{ value: string; label: string }>;
  selectedSort: string;
  onSortChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        Sort by:
      </span>
      <div className="flex gap-2">
        {options.map(option => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className="px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: selectedSort === option.value ? 'var(--tassir-navy)' : 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: selectedSort === option.value ? 'white' : 'var(--tassir-navy)',
              fontWeight: selectedSort === option.value ? 500 : 400
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Stepper (alias for StepNavigation)
export function Stepper({ 
  steps,
  currentStep
}: {
  steps: Array<{ id: string; label: string; status?: 'completed' | 'current' | 'upcoming' }>;
  currentStep: string;
}) {
  return <StepNavigation steps={steps} currentStep={currentStep} />;
}

// Wizard (alias for WizardNavigation)
export function Wizard({ 
  currentStep,
  totalSteps,
  onNext,
  onPrev
}: {
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onPrev?: () => void;
}) {
  return (
    <WizardNavigation
      currentStep={currentStep}
      totalSteps={totalSteps}
      onNext={onNext}
      onPrev={onPrev}
    />
  );
}

// Tab Panel
export function TabPanel({ 
  children,
  value,
  activeValue
}: {
  children: React.ReactNode;
  value: string;
  activeValue: string;
}) {
  if (value !== activeValue) return null;
  
  return <div className="py-4">{children}</div>;
}