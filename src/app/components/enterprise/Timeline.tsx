import { Clock, User, CheckCircle, AlertCircle, Info, XCircle } from "lucide-react";
import { GlassCard } from "../GlassCard";

export interface TimelineEvent {
  id: string;
  timestamp: Date | string;
  title: string;
  description?: string;
  user?: {
    name: string;
    avatar?: string;
  };
  type?: 'success' | 'error' | 'warning' | 'info' | 'default';
  metadata?: Record<string, any>;
}

interface TimelineProps {
  events: TimelineEvent[];
  variant?: 'default' | 'compact';
  showRelativeTime?: boolean;
}

export function Timeline({
  events,
  variant = 'default',
  showRelativeTime = true
}: TimelineProps) {
  const getEventIcon = (type?: TimelineEvent['type']) => {
    switch (type) {
      case 'success':
        return { Icon: CheckCircle, color: '#10b981' };
      case 'error':
        return { Icon: XCircle, color: '#dc2626' };
      case 'warning':
        return { Icon: AlertCircle, color: 'var(--tassir-orange)' };
      case 'info':
        return { Icon: Info, color: 'var(--tassir-purple)' };
      default:
        return { Icon: Clock, color: 'var(--tassir-navy)' };
    }
  };

  const formatTimestamp = (timestamp: Date | string) => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    
    if (showRelativeTime) {
      const now = new Date();
      const diff = now.getTime() - date.getTime();
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(diff / 3600000);
      const days = Math.floor(diff / 86400000);

      if (minutes < 1) return 'Just now';
      if (minutes < 60) return `${minutes}m ago`;
      if (hours < 24) return `${hours}h ago`;
      if (days < 7) return `${days}d ago`;
    }

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (variant === 'compact') {
    return (
      <div className="space-y-2">
        {events.map((event) => {
          const { Icon, color } = getEventIcon(event.type);
          return (
            <div
              key={event.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-opacity-50 transition-colors cursor-pointer"
              style={{ background: 'rgba(15, 29, 74, 0.03)' }}
            >
              <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
              <div className="flex-1 min-w-0">
                <div
                  className="text-sm mb-0.5"
                  style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
                >
                  {event.title}
                </div>
                {event.description && (
                  <div
                    className="text-xs mb-1"
                    style={{ color: 'var(--tassir-text-secondary)' }}
                  >
                    {event.description}
                  </div>
                )}
              </div>
              <div
                className="text-xs flex-shrink-0"
                style={{ color: 'var(--tassir-text-muted)' }}
              >
                {formatTimestamp(event.timestamp)}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div
        className="absolute left-6 top-0 bottom-0 w-0.5"
        style={{ background: 'var(--tassir-glass-border)' }}
      />

      <div className="space-y-8">
        {events.map((event, index) => {
          const { Icon, color } = getEventIcon(event.type);
          const isLast = index === events.length - 1;

          return (
            <div key={event.id} className="relative pl-16">
              {/* Timeline Node */}
              <div
                className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.98)',
                  border: `2px solid ${color}`,
                  top: 0,
                }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>

              {/* Event Card */}
              <GlassCard className={isLast ? '' : 'mb-0'}>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <h4
                      className="text-base mb-1"
                      style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}
                    >
                      {event.title}
                    </h4>
                    <div
                      className="text-sm flex items-center gap-2"
                      style={{ color: 'var(--tassir-text-muted)' }}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {formatTimestamp(event.timestamp)}
                    </div>
                  </div>

                  {event.user && (
                    <div className="flex items-center gap-2">
                      {event.user.avatar ? (
                        <img
                          src={event.user.avatar}
                          alt={event.user.name}
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                          style={{
                            background: 'var(--tassir-navy)',
                            color: 'white',
                            fontWeight: 600,
                          }}
                        >
                          {event.user.name?.charAt(0) || 'U'}
                        </div>
                      )}
                      <div>
                        <div
                          className="text-sm"
                          style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
                        >
                          {event.user.name}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Description */}
                {event.description && (
                  <p
                    className="text-sm mb-3"
                    style={{ color: 'var(--tassir-text-secondary)' }}
                  >
                    {event.description}
                  </p>
                )}

                {/* Metadata */}
                {event.metadata && Object.keys(event.metadata).length > 0 && (
                  <div
                    className="pt-3 border-t"
                    style={{ borderColor: 'var(--tassir-glass-border)' }}
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(event.metadata).map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="text-xs mb-0.5"
                            style={{ color: 'var(--tassir-text-muted)' }}
                          >
                            {key}
                          </div>
                          <div
                            className="text-sm"
                            style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
                          >
                            {String(value)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}