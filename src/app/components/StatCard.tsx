import { ReactNode, useState } from 'react';
import { TrendingUp, TrendingDown, MoreVertical, Eye, RefreshCw } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: ReactNode;
  intelligence?: boolean;
  onClick?: () => void;
  onRefresh?: () => void;
}

export function StatCard({ title, value, change, icon, intelligence = false, onClick, onRefresh }: StatCardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;
  const [showMenu, setShowMenu] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      if (onRefresh) onRefresh();
    }, 800);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick) onClick();
  };

  return (
    <div 
      className="glass-card-hover p-6 cursor-pointer group relative"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm text-[var(--tassir-text-secondary)]">
          {title}
        </div>
        <div className="flex items-center gap-2">
          {icon && (
            <div 
              className={`p-2 rounded-lg ${intelligence ? 'bg-[rgba(66,0,166,0.08)] text-[var(--tassir-purple)]' : 'bg-[rgba(15,29,74,0.06)] text-[var(--tassir-navy)]'}`}
            >
              {icon}
            </div>
          )}
          <div className="relative opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1.5 rounded hover:bg-white/50 transition-colors"
            >
              <MoreVertical className="w-4 h-4 text-[var(--tassir-text-muted)]" />
            </button>
            {showMenu && (
              <div 
                className="absolute right-0 mt-2 w-48 rounded-lg border shadow-lg z-50"
                style={{
                  background: 'white',
                  borderColor: 'var(--tassir-glass-border)',
                  boxShadow: 'var(--tassir-glass-shadow)'
                }}
              >
                <button
                  onClick={handleViewDetails}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover-tassir transition-colors rounded-t-lg text-tassir-primary"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>
                <div className="h-px bg-[var(--tassir-glass-border)]" />
                <button
                  onClick={handleRefresh}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover-tassir transition-colors rounded-b-lg text-tassir-primary"
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <div className="text-3xl font-semibold mb-1 text-[var(--tassir-navy)]">
            {value}
          </div>
          {change !== undefined && (
            <div className="flex items-center gap-1 text-sm">
              {isPositive && <TrendingUp className="w-4 h-4 accent-primary" />}
              {isNegative && <TrendingDown className="w-4 h-4 text-[var(--tassir-error)]" />}
              <span className={isPositive ? 'accent-primary' : isNegative ? 'text-[var(--tassir-error)]' : 'text-[var(--tassir-text-muted)]'}>
                {isPositive && '+'}{change}%
              </span>
              <span className="text-[var(--tassir-text-muted)]">vs last period</span>
            </div>
          )}
        </div>
        
        {intelligence && (
          <div className="ai-badge">
            AI
          </div>
        )}
      </div>
    </div>
  );
}