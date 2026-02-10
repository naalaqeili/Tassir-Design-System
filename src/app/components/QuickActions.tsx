import { useState } from 'react';
import { 
  Plus, 
  FileText, 
  Users, 
  GitBranch,
  Calendar,
  Database,
  Upload,
  Download,
  X
} from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: typeof FileText;
  color: string;
  action: () => void;
}

interface QuickActionsProps {
  onActionClick?: (actionId: string) => void;
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const actions: QuickAction[] = [
    {
      id: 'new-report',
      label: 'New Report',
      icon: FileText,
      color: 'var(--tassir-navy)',
      action: () => handleAction('new-report'),
    },
    {
      id: 'add-user',
      label: 'Add User',
      icon: Users,
      color: 'var(--tassir-info)',
      action: () => handleAction('add-user'),
    },
    {
      id: 'create-workflow',
      label: 'Create Workflow',
      icon: GitBranch,
      color: 'var(--tassir-purple)',
      action: () => handleAction('create-workflow'),
    },
    {
      id: 'schedule-meeting',
      label: 'Schedule',
      icon: Calendar,
      color: 'var(--tassir-orange)',
      action: () => handleAction('schedule-meeting'),
    },
    {
      id: 'import-data',
      label: 'Import Data',
      icon: Upload,
      color: 'var(--tassir-success)',
      action: () => handleAction('import-data'),
    },
    {
      id: 'export-data',
      label: 'Export Data',
      icon: Download,
      color: 'var(--tassir-navy)',
      action: () => handleAction('export-data'),
    },
    {
      id: 'database',
      label: 'Database',
      icon: Database,
      color: 'var(--tassir-info)',
      action: () => handleAction('database'),
    },
  ];

  const handleAction = (actionId: string) => {
    onActionClick?.(actionId);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-24 right-6" style={{ zIndex: 999 }}>
      {/* Action Menu */}
      {isOpen && (
        <div className="mb-4 space-y-2 animate-in fade-in slide-in-from-bottom-5">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.action}
                className="glass-card-hover flex items-center gap-3 px-4 py-3 rounded-full shadow-tassir-lg hover:scale-105 hover:-translate-x-2"
                style={{
                  animationDelay: `${index * 50}ms`,
                  width: '200px',
                }}
              >
                <div 
                  className="p-2 rounded-lg"
                  style={{ background: `${action.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: action.color }} />
                </div>
                <span className="text-sm font-medium text-[var(--tassir-navy)]">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full shadow-tassir-lg transition-all hover:scale-110 text-white"
        style={{
          background: isOpen 
            ? 'var(--tassir-orange)' 
            : 'linear-gradient(135deg, var(--tassir-navy), var(--tassir-info))',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
        }}
      >
        {isOpen ? (
          <X className="w-6 h-6" style={{ transform: 'rotate(-45deg)' }} />
        ) : (
          <Plus className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}