import { ReactNode } from 'react';
import { X, ChevronRight } from 'lucide-react';

interface DrillDownPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  breadcrumbs?: string[];
  children: ReactNode;
}

export function DrillDownPanel({ 
  isOpen, 
  onClose, 
  title, 
  breadcrumbs,
  children 
}: DrillDownPanelProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-6"
      style={{ 
        zIndex: 10000,
        background: 'rgba(15, 29, 74, 0.5)',
        backdropFilter: 'blur(8px)',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel-lg w-full max-w-6xl h-[90vh] rounded-xl shadow-tassir-xl animate-in fade-in zoom-in-95 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b divider-tassir bg-[rgba(255,255,255,0.6)]">
          <div>
            {breadcrumbs && breadcrumbs.length > 0 && (
              <div className="flex items-center gap-2 text-sm mb-2 text-[var(--tassir-text-muted)]">
                {breadcrumbs.map((crumb, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span>{crumb}</span>
                    {index < breadcrumbs.length - 1 && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                ))}
              </div>
            )}
            <h2 className="text-[var(--tassir-navy)]">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-[var(--tassir-text-muted)]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}