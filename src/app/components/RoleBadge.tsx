import { Crown, Briefcase, BarChart3, Settings } from "lucide-react";

interface RoleBadgeProps {
  role: 'executive' | 'operations' | 'analyst' | 'admin';
  size?: 'sm' | 'md' | 'lg';
}

const roleConfig = {
  executive: {
    label: 'Executive',
    icon: Crown,
    color: 'var(--tassir-purple)',
  },
  operations: {
    label: 'Operations',
    icon: Briefcase,
    color: 'var(--tassir-navy)',
  },
  analyst: {
    label: 'Analyst',
    icon: BarChart3,
    color: 'var(--tassir-info)',
  },
  admin: {
    label: 'Administrator',
    icon: Settings,
    color: 'var(--tassir-orange)',
  },
};

export function RoleBadge({ role, size = 'md' }: RoleBadgeProps) {
  const config = roleConfig[role] || roleConfig.admin; // Fallback to admin if role not found
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };
  
  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div 
      className={`inline-flex items-center gap-2 rounded-full ${sizeClasses[size]}`}
      style={{ 
        background: `${config.color}15`,
        border: `1px solid ${config.color}30`,
        color: config.color,
        fontWeight: 500
      }}
    >
      <Icon className={iconSizes[size]} />
      <span>{config.label}</span>
    </div>
  );
}