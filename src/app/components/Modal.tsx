import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { TassirButton } from './TassirButton';
import { GlassInput, GlassTextarea } from './GlassInput';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showFooter?: boolean;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  showFooter = true,
  primaryAction,
  secondaryAction 
}: ModalProps) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ 
        zIndex: 9999,
        background: 'rgba(15, 29, 74, 0.4)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={onClose}
    >
      <div
        className={`glass-panel-lg w-full ${sizeClasses[size]} rounded-2xl shadow-tassir-xl animate-in fade-in zoom-in-95`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b divider-tassir">
          <h2 className="text-[var(--tassir-navy)]">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--tassir-section)] transition-colors"
          >
            <X className="w-5 h-5 text-[var(--tassir-text-muted)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>

        {/* Footer */}
        {showFooter && (
          <div className="flex items-center justify-end gap-3 p-6 border-t divider-tassir">
            {secondaryAction && (
              <TassirButton variant="ghost" onClick={secondaryAction.onClick}>
                {secondaryAction.label}
              </TassirButton>
            )}
            {primaryAction && (
              <TassirButton variant="primary" onClick={primaryAction.onClick}>
                {primaryAction.label}
              </TassirButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export { GlassInput, GlassTextarea };