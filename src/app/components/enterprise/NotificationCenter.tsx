import { useState } from "react";
import { Bell, X, Check, Info, AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";
import { createPortal } from "react-dom";

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date | string;
  read: boolean;
  actionLabel?: string;
  onAction?: () => void;
}

interface NotificationCenterProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClear: (id: string) => void;
  onClearAll: () => void;
}

export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClear,
  onClearAll
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return { Icon: CheckCircle, color: '#10b981' };
      case 'error':
        return { Icon: XCircle, color: '#dc2626' };
      case 'warning':
        return { Icon: AlertCircle, color: 'var(--tassir-orange)' };
      default:
        return { Icon: Info, color: 'var(--tassir-purple)' };
    }
  };

  const formatTimestamp = (timestamp: Date | string) => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const NotificationPanel = () => (
    <div
      className="fixed top-20 right-6 w-96 max-h-[calc(100vh-120px)] rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        border: '1px solid var(--tassir-glass-border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Header */}
      <div
        className="p-4 border-b flex items-center justify-between"
        style={{ borderColor: 'var(--tassir-glass-border)' }}
      >
        <div>
          <h3
            className="text-lg"
            style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}
          >
            Notifications
          </h3>
          {unreadCount > 0 && (
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {unreadCount} unread
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <TassirButton variant="ghost" size="sm" onClick={onMarkAllAsRead}>
              <Check className="w-4 h-4 mr-1" />
              Mark all read
            </TassirButton>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-opacity-80 transition-colors"
            style={{ background: 'rgba(15, 29, 74, 0.08)' }}
          >
            <X className="w-4 h-4" style={{ color: 'var(--tassir-text-secondary)' }} />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-4xl mb-4">🔔</div>
            <div
              className="text-sm mb-2"
              style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}
            >
              No notifications
            </div>
            <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              You're all caught up!
            </div>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            {notifications.map((notification) => {
              const { Icon, color } = getNotificationIcon(notification.type);
              return (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-opacity-50 transition-colors ${
                    !notification.read ? 'bg-opacity-30' : ''
                  }`}
                  style={{
                    background: !notification.read
                      ? 'rgba(15, 29, 74, 0.03)'
                      : 'transparent',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4
                          className="text-sm"
                          style={{
                            color: 'var(--tassir-navy)',
                            fontWeight: notification.read ? 500 : 600,
                          }}
                        >
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                            style={{ background: 'var(--tassir-navy)' }}
                          />
                        )}
                      </div>

                      <p
                        className="text-xs mb-2"
                        style={{ color: 'var(--tassir-text-secondary)' }}
                      >
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs"
                          style={{ color: 'var(--tassir-text-muted)' }}
                        >
                          {formatTimestamp(notification.timestamp)}
                        </span>

                        <div className="flex items-center gap-2">
                          {notification.actionLabel && notification.onAction && (
                            <button
                              onClick={notification.onAction}
                              className="text-xs hover:opacity-80 transition-opacity"
                              style={{
                                color: 'var(--tassir-navy)',
                                fontWeight: 600,
                              }}
                            >
                              {notification.actionLabel}
                            </button>
                          )}
                          {!notification.read && (
                            <button
                              onClick={() => onMarkAsRead(notification.id)}
                              className="p-1 rounded hover:bg-opacity-80 transition-colors"
                              style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                            >
                              <Check
                                className="w-3 h-3"
                                style={{ color: 'var(--tassir-text-secondary)' }}
                              />
                            </button>
                          )}
                          <button
                            onClick={() => onClear(notification.id)}
                            className="p-1 rounded hover:bg-opacity-80 transition-colors"
                            style={{ background: 'rgba(220, 38, 38, 0.1)' }}
                          >
                            <X
                              className="w-3 h-3"
                              style={{ color: '#dc2626' }}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div
          className="p-3 border-t"
          style={{ borderColor: 'var(--tassir-glass-border)' }}
        >
          <TassirButton
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="w-full"
          >
            Clear all notifications
          </TassirButton>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl hover:bg-opacity-80 transition-colors"
        style={{ background: 'rgba(15, 29, 74, 0.08)' }}
      >
        <Bell className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        {unreadCount > 0 && (
          <div
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
            style={{
              background: '#dc2626',
              color: 'white',
              fontWeight: 600,
            }}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </div>
        )}
      </button>

      {/* Panel */}
      {isOpen && createPortal(
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <NotificationPanel />
        </>,
        document.body
      )}
    </>
  );
}
