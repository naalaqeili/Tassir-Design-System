import { ReactNode } from 'react';
import { X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  position?: 'left' | 'right';
  width?: string;
}

export function Sidebar({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  position = 'right',
  width = '400px'
}: SidebarProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0"
        style={{ 
          zIndex: 9998,
          background: 'rgba(15, 29, 74, 0.3)',
          backdropFilter: 'blur(2px)',
        }}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`glass-panel-lg fixed top-0 ${position === 'right' ? 'right-0' : 'left-0'} h-full shadow-tassir-xl animate-in ${position === 'right' ? 'slide-in-from-right' : 'slide-in-from-left'}`}
        style={{
          zIndex: 9999,
          width,
          borderLeft: position === 'right' ? '1px solid var(--tassir-glass-border)' : 'none',
          borderRight: position === 'left' ? '1px solid var(--tassir-glass-border)' : 'none',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b divider-tassir">
          <h2 className="text-[var(--tassir-navy)]">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-[var(--tassir-text-muted)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ height: 'calc(100vh - 88px)' }}>
          {children}
        </div>
      </div>
    </>
  );
}