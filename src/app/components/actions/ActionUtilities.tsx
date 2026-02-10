import React from 'react';
import { 
  Play,
  Square,
  Pause,
  Lock,
  Unlock,
  Calendar,
  Bell,
  BellOff,
  UserPlus,
  UserMinus,
  Pin,
  PinOff,
  Star,
  Eye,
  EyeOff,
  Copy,
  GitCompare,
  GitBranch,
  Move,
  Link2,
  ExternalLink,
  Printer,
  History,
  FileText,
  ScrollText,
  Key,
  ShieldCheck,
  ShieldX,
  AlertOctagon,
  Sparkles,
  Target,
  CheckCheck,
  TrendingUp
} from 'lucide-react';
import { ButtonProps } from './Buttons';
import { PrimaryButton, SecondaryButton, DestructiveButton } from './Buttons';

// Workflow Action Buttons (417-425)
export function StatusChangeAction({ 
  onClick, 
  newStatus,
  children,
  ...props 
}: ButtonProps & { newStatus?: string }) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      {children || `Change to ${newStatus}`}
    </SecondaryButton>
  );
}

export function PriorityChangeAction({ 
  onClick, 
  priority,
  children,
  ...props 
}: ButtonProps & { priority?: string }) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      {children || `Set ${priority} Priority`}
    </SecondaryButton>
  );
}

export function AssignOwnerAction({ onClick, children = 'Assign Owner', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <UserPlus className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ChangeRoleAction({ onClick, children = 'Change Role', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Key className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function PermissionAction({ onClick, children = 'Manage Permissions', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <ShieldCheck className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function LockWorkflowAction({ onClick, children = 'Lock Workflow', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Lock className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnlockWorkflowAction({ onClick, children = 'Unlock Workflow', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Unlock className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Process Actions (426-429)
export function StartProcessAction({ onClick, children = 'Start Process', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Play className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function EndProcessAction({ onClick, children = 'End Process', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <Square className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

export function PauseProcessAction({ onClick, children = 'Pause Process', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Pause className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ResumeProcessAction({ onClick, children = 'Resume Process', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Play className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

// Automation Actions (430-431)
export function TriggerAutomation({ onClick, children = 'Trigger Automation', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <Sparkles className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function ScheduleAction({ onClick, children = 'Schedule', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Calendar className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnscheduleAction({ onClick, children = 'Unschedule', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Calendar className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// AI Actions (433-437)
export function AIAssistAction({ onClick, children = 'AI Assist', ...props }: ButtonProps) {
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

export function AIExplainAction({ onClick, children = 'AI Explain', ...props }: ButtonProps) {
  return (
    <AIAssistAction onClick={onClick} {...props}>
      {children}
    </AIAssistAction>
  );
}

export function AIValidateAction({ onClick, children = 'AI Validate', ...props }: ButtonProps) {
  return (
    <AIAssistAction onClick={onClick} {...props}>
      <CheckCheck className="w-4 h-4" />
      {children}
    </AIAssistAction>
  );
}

export function AIRecommendAction({ onClick, children = 'AI Recommend', ...props }: ButtonProps) {
  return (
    <AIAssistAction onClick={onClick} {...props}>
      <Target className="w-4 h-4" />
      {children}
    </AIAssistAction>
  );
}

export function AIConfidenceAction({ onClick, children = 'Check Confidence', ...props }: ButtonProps) {
  return (
    <AIAssistAction onClick={onClick} {...props}>
      <TrendingUp className="w-4 h-4" />
      {children}
    </AIAssistAction>
  );
}

// Notification & Subscribe Actions (438-441)
export function NotificationAction({ onClick, children = 'Notify', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Bell className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function SubscribeAction({ onClick, children = 'Subscribe', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Bell className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnsubscribeAction({ onClick, children = 'Unsubscribe', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <BellOff className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function FollowAction({ onClick, children = 'Follow', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <UserPlus className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnfollowAction({ onClick, children = 'Unfollow', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <UserMinus className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Pin & Favorite Actions (445-450)
export function PinAction({ onClick, children = 'Pin', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Pin className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnpinAction({ onClick, children = 'Unpin', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <PinOff className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function FavoriteAction({ onClick, children = 'Favorite', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Star className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnfavoriteAction({ onClick, children = 'Unfavorite', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Star className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function WatchAction({ onClick, children = 'Watch', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Eye className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function UnwatchAction({ onClick, children = 'Unwatch', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <EyeOff className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Compare & Duplicate Actions (451-454)
export function CompareAction({ onClick, children = 'Compare', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <GitCompare className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function DuplicateAction({ onClick, children = 'Duplicate', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Copy className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function CloneAction({ onClick, children = 'Clone', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <GitBranch className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function MoveAction({ onClick, children = 'Move', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Move className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Link & Tab Actions (455-456)
export function CopyLinkAction({ onClick, children = 'Copy Link', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Link2 className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function OpenInNewTabAction({ onClick, children = 'Open in New Tab', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <ExternalLink className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// View Actions (457-460)
export function PrintAction({ onClick, children = 'Print', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Printer className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ViewHistoryAction({ onClick, children = 'View History', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <History className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ViewAuditAction({ onClick, children = 'View Audit Log', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <FileText className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function ViewLogsAction({ onClick, children = 'View Logs', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <ScrollText className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

// Access Control Actions (461-463)
export function RequestAccessAction({ onClick, children = 'Request Access', ...props }: ButtonProps) {
  return (
    <SecondaryButton onClick={onClick} {...props}>
      <Key className="w-4 h-4" />
      {children}
    </SecondaryButton>
  );
}

export function GrantAccessAction({ onClick, children = 'Grant Access', ...props }: ButtonProps) {
  return (
    <PrimaryButton onClick={onClick} {...props}>
      <ShieldCheck className="w-4 h-4" />
      {children}
    </PrimaryButton>
  );
}

export function RevokeAccessAction({ onClick, children = 'Revoke Access', ...props }: ButtonProps) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <ShieldX className="w-4 h-4" />
      {children}
    </DestructiveButton>
  );
}

// Emergency Action (464)
export function EmergencyStopAction({ onClick, children = 'EMERGENCY STOP', ...props }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-lg"
      style={{
        background: 'var(--tassir-error)',
        color: 'white',
        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
      }}
      {...props}
    >
      <AlertOctagon className="w-6 h-6" />
      {children}
    </button>
  );
}

// Batch Actions (414-415)
export function BatchApprovalAction({ 
  onClick, 
  count,
  children,
  ...props 
}: ButtonProps & { count?: number }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2.5 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      style={{
        background: 'var(--tassir-success)',
        color: 'white'
      }}
      {...props}
    >
      <CheckCheck className="w-4 h-4" />
      {children || `Approve ${count || 'All'}`}
    </button>
  );
}

export function BatchRejectionAction({ 
  onClick, 
  count,
  children,
  ...props 
}: ButtonProps & { count?: number }) {
  return (
    <DestructiveButton onClick={onClick} {...props}>
      <Square className="w-4 h-4" />
      {children || `Reject ${count || 'All'}`}
    </DestructiveButton>
  );
}

// Multi-select Actions (413)
export function MultiSelectActions({ 
  selectedCount,
  actions,
  onClearSelection,
  className = '' 
}: {
  selectedCount: number;
  actions: React.ReactNode;
  onClearSelection?: () => void;
  className?: string;
}) {
  if (selectedCount === 0) return null;

  return (
    <div 
      className={`flex items-center gap-4 p-4 rounded-lg border ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        borderColor: 'var(--tassir-glass-border)'
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          {selectedCount} selected
        </span>
        {onClearSelection && (
          <button
            onClick={onClearSelection}
            className="text-xs px-2 py-1 rounded hover:bg-white/50 transition-colors"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Clear
          </button>
        )}
      </div>
      <div 
        className="w-px h-6"
        style={{ background: 'var(--tassir-glass-border)' }}
      />
      <div className="flex items-center gap-2">
        {actions}
      </div>
    </div>
  );
}

// Hover Actions (411)
export function HoverActions({ 
  actions,
  className = '' 
}: {
  actions: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 ${className}`}>
      {actions}
    </div>
  );
}

// Selection Actions (412)
export function SelectionActions({ 
  isSelected,
  onToggle,
  actions,
  className = '' 
}: {
  isSelected: boolean;
  onToggle?: () => void;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={onToggle}
        className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all"
        style={{
          borderColor: isSelected ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)',
          background: isSelected ? 'var(--tassir-navy)' : 'white'
        }}
      >
        {isSelected && <CheckCheck className="w-3 h-3 text-white" />}
      </button>
      {isSelected && actions && (
        <div className="flex items-center gap-1">
          {actions}
        </div>
      )}
    </div>
  );
}
