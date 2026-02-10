import React from 'react';
import { 
  Plus,
  Trash2,
  Edit,
  Download,
  Upload,
  Share2,
  RefreshCw,
  RotateCcw,
  X,
  Save,
  Check,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  UserPlus,
  UserMinus,
  Archive,
  Lock,
  Unlock,
  Play,
  Pause,
  Square,
  Sparkles,
  HelpCircle,
  Target,
  Zap,
  Copy,
  ExternalLink,
  FileDown,
  FileUp,
  Send,
  Eye,
  Link as LinkIcon,
  Loader2
} from 'lucide-react';

export interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  size?: 'sm' | 'md' | 'lg';
}

// Primary Buttons (341-344)
export function PrimaryButton({ 
  children, 
  onClick, 
  disabled, 
  loading,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${className}`}
      style={{
        background: 'var(--tassir-navy)',
        color: 'white'
      }}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

export function SecondaryButton({ 
  children, 
  onClick, 
  disabled,
  loading,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${className}`}
      style={{
        background: 'white',
        color: 'var(--tassir-navy)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

export function TertiaryButton({ 
  children, 
  onClick, 
  disabled,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/50 ${className}`}
      style={{
        background: 'transparent',
        color: 'var(--tassir-navy)'
      }}
    >
      {children}
    </button>
  );
}

export function AccentButton({ 
  children, 
  onClick, 
  disabled,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'var(--tassir-orange)',
        color: 'white'
      }}
    >
      {children}
    </button>
  );
}

// Status Buttons (345-347)
export function DestructiveButton({ 
  children, 
  onClick, 
  disabled,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'var(--tassir-error)',
        color: 'white'
      }}
    >
      {children}
    </button>
  );
}

export function SuccessButton({ 
  children, 
  onClick, 
  disabled,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'var(--tassir-success)',
        color: 'white'
      }}
    >
      {children}
    </button>
  );
}

export function WarningButton({ 
  children, 
  onClick, 
  disabled,
  className = '',
  size = 'md'
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizes[size]} rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'var(--tassir-warning)',
        color: 'white'
      }}
    >
      {children}
    </button>
  );
}

// Icon Buttons (348-350)
export function IconButton({ 
  icon: Icon,
  onClick,
  disabled,
  title,
  className = '',
  size = 'md'
}: {
  icon: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${sizes[size]} rounded-lg flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        color: 'var(--tassir-navy)'
      }}
    >
      <Icon className={iconSizes[size]} />
    </button>
  );
}

export function FloatingActionButton({ 
  icon: Icon,
  onClick,
  className = ''
}: {
  icon: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 z-50 ${className}`}
      style={{
        background: 'var(--tassir-navy)',
        color: 'white'
      }}
    >
      <Icon className="w-6 h-6" />
    </button>
  );
}

// Button Groups (354-355)
export function ButtonGroup({ 
  buttons,
  className = '' 
}: { 
  buttons: Array<{ label: string; onClick: () => void; active?: boolean }>;
  className?: string;
}) {
  return (
    <div className={`inline-flex rounded-lg overflow-hidden ${className}`} style={{ border: '1px solid var(--tassir-glass-border)' }}>
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={button.onClick}
          className="px-4 py-2 text-sm font-medium transition-all border-r last:border-r-0"
          style={{
            background: button.active ? 'var(--tassir-navy)' : 'white',
            color: button.active ? 'white' : 'var(--tassir-navy)',
            borderColor: 'var(--tassir-glass-border)'
          }}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}

// Action Buttons with Icons (357-382)
export function AddButton({ onClick, children = 'Add', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Plus className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function RemoveButton({ onClick, children = 'Remove', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Trash2 className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function EditButton({ onClick, children = 'Edit', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Edit className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function DeleteButton({ onClick, children = 'Delete', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <Trash2 className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

export function ArchiveButton({ onClick, children = 'Archive', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Archive className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function RestoreButton({ onClick, children = 'Restore', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <RotateCcw className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function LockButton({ onClick, children = 'Lock', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Lock className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnlockButton({ onClick, children = 'Unlock', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Unlock className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function CopyButton({ onClick, children = 'Copy', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Copy className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function DownloadButton({ onClick, children = 'Download', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Download className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UploadButton({ onClick, children = 'Upload', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Upload className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ExportButton({ onClick, children = 'Export', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <FileDown className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ImportButton({ onClick, children = 'Import', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <FileUp className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ShareButton({ onClick, children = 'Share', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Share2 className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function RefreshButton({ onClick, children = 'Refresh', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <RefreshCw className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function SaveButton({ onClick, children = 'Save', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Save className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function SubmitButton({ onClick, children = 'Submit', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Send className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function ApproveButton({ onClick, children = 'Approve', ...props }: ButtonProps) {
  return (
    <SuccessButton onClick={onClick} {...props}>
      <ThumbsUp className="w-4 h-4" />
      {children}
    </SuccessButton>
  );
}

export function RejectButton({ onClick, children = 'Reject', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <ThumbsDown className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

export function AssignButton({ onClick, children = 'Assign', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <UserPlus className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnassignButton({ onClick, children = 'Unassign', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <UserMinus className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Process Control Buttons (383-386)
export function RunActionButton({ onClick, children = 'Run', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Play className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function StopActionButton({ onClick, children = 'Stop', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <Square className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

export function PauseActionButton({ onClick, children = 'Pause', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Pause className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ResumeActionButton({ onClick, children = 'Resume', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Play className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

// AI Action Buttons (387-391)
export function AIActionButton({ onClick, children, ...props }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2.5 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      style={{
        background: 'var(--tassir-purple)',
        color: 'white'
      }}
      {...props}
    >
      <Sparkles className="w-4 h-4" />
      {children}
    </button>
  );
}

export function ExplainButton({ onClick, children = 'Explain', ...props }: ButtonProps) {
  return (
    <AIActionButton onClick={onClick} {...props}>
      {children}
    </AIActionButton>
  );
}

export function PredictButton({ onClick, children = 'Predict', ...props }: ButtonProps) {
  return (
    <AIActionButton onClick={onClick} {...props}>
      <Target className="w-4 h-4" />
      {children}
    </AIActionButton>
  );
}

export function RecommendButton({ onClick, children = 'Recommend', ...props }: ButtonProps) {
  return (
    <AIActionButton onClick={onClick} {...props}>
      <TrendingUp className="w-4 h-4" />
      {children}
    </AIActionButton>
  );
}

export function SimulateButton({ onClick, children = 'Simulate', ...props }: ButtonProps) {
  return (
    <AIActionButton onClick={onClick} {...props}>
      <Zap className="w-4 h-4" />
      {children}
    </AIActionButton>
  );
}

// Confirmation Buttons (392-393)
export function ConfirmButton({ onClick, children = 'Confirm', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Check className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function CancelButton({ onClick, children = 'Cancel', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <X className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Dialog Action Buttons (394-400)
export function AcceptButton({ onClick, children = 'Accept', ...props }: ButtonProps) {
  return (
    <SuccessButton onClick={onClick} {...props}>
      <Check className="w-4 h-4" />
      {children}
    </SuccessButton>
  );
}

export function DeclineButton({ onClick, children = 'Decline', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <X className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

export function RetryButton({ onClick, children = 'Retry', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <RefreshCw className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ResetButton({ onClick, children = 'Reset', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <RotateCcw className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ContinueButton({ onClick, children = 'Continue', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      {children}
    </PrimaryButton>
  );
}

export function SkipButton({ onClick, children = 'Skip', ...props }: ButtonProps) {
  return (
    <TertiaryButton onClick={onClick} {...props}>
      {children}
    </TertiaryButton>
  );
}

export function CloseButton({ onClick, children = 'Close', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <X className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Utility Buttons
export function CopyLinkButton({ onClick, children = 'Copy Link', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <LinkIcon className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function OpenInNewTabButton({ onClick, children = 'Open', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <ExternalLink className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ViewButton({ onClick, children = 'View', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Eye className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}
