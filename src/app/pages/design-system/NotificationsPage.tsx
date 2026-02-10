import { Bell, AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'success', message: 'System backup completed successfully', time: '2 min ago' },
    { id: 2, type: 'warning', message: 'Server load at 85%, consider scaling', time: '15 min ago' },
    { id: 3, type: 'info', message: 'New update available for installation', time: '1 hour ago' },
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Notifications</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Toast messages, banners, badges, and alert components.
        </p>
      </div>

      <ComponentShowcase title="Alert Banners" description="Persistent notification banners" icon={Bell}>
        <div className="space-y-4">
          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid var(--tassir-success)'
            }}
          >
            <CheckCircle2 size={20} style={{ color: 'var(--tassir-success)' }} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--tassir-success)' }}>
                Success
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                Your changes have been saved successfully.
              </p>
            </div>
            <button className="p-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              <X size={18} />
            </button>
          </div>

          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid var(--tassir-warning)'
            }}
          >
            <AlertCircle size={20} style={{ color: 'var(--tassir-warning)' }} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--tassir-warning)' }}>
                Warning
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                System resources are running low. Please review and optimize.
              </p>
            </div>
            <button className="p-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              <X size={18} />
            </button>
          </div>

          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--tassir-error)'
            }}
          >
            <AlertCircle size={20} style={{ color: 'var(--tassir-error)' }} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--tassir-error)' }}>
                Error
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                Failed to process request. Please try again or contact support.
              </p>
            </div>
            <button className="p-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              <X size={18} />
            </button>
          </div>

          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid var(--tassir-info)'
            }}
          >
            <Info size={20} style={{ color: 'var(--tassir-info)' }} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--tassir-info)' }}>
                Information
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                Scheduled maintenance will occur on Sunday at 2:00 AM EST.
              </p>
            </div>
            <button className="p-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              <X size={18} />
            </button>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Notification Center" description="Centralized notification list" icon={Bell}>
        <div className="tassir-card p-6 max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Bell size={20} style={{ color: 'var(--tassir-navy)' }} />
              <h3 style={{ color: 'var(--tassir-navy)' }}>Notifications</h3>
            </div>
            <span 
              className="px-2 py-1 rounded-full text-xs font-medium"
              style={{ background: 'var(--tassir-error)', color: 'white' }}
            >
              {notifications.length}
            </span>
          </div>

          <div className="space-y-3">
            {notifications.map((notif) => (
              <div 
                key={notif.id}
                className="p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer"
                style={{ border: '1px solid var(--tassir-glass-border)' }}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                    style={{
                      background: notif.type === 'success' ? 'var(--tassir-success)' :
                                notif.type === 'warning' ? 'var(--tassir-warning)' :
                                'var(--tassir-info)'
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: 'var(--tassir-text-primary)' }}>
                      {notif.message}
                    </p>
                    <small style={{ color: 'var(--tassir-text-muted)' }}>
                      {notif.time}
                    </small>
                  </div>
                  <button
                    onClick={() => setNotifications(notifications.filter(n => n.id !== notif.id))}
                    className="p-1"
                    style={{ color: 'var(--tassir-text-secondary)' }}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {notifications.length === 0 && (
            <div className="text-center py-8">
              <Bell size={48} className="mx-auto mb-3 opacity-30" style={{ color: 'var(--tassir-text-secondary)' }} />
              <p style={{ color: 'var(--tassir-text-secondary)' }}>No new notifications</p>
            </div>
          )}

          {notifications.length > 0 && (
            <button 
              onClick={() => setNotifications([])}
              className="w-full mt-4 px-4 py-2 rounded-lg text-sm font-medium tassir-glass"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Mark all as read
            </button>
          )}
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Toast Notifications" description="Temporary popup messages" icon={Bell}>
        <div className="space-y-4">
          <p style={{ color: 'var(--tassir-text-secondary)' }}>
            Click buttons below to trigger toast notifications (simulated):
          </p>
          <div className="flex flex-wrap gap-3">
            <button 
              className="px-6 py-3 rounded-lg font-medium"
              style={{ background: 'var(--tassir-success)', color: 'white' }}
            >
              Show Success Toast
            </button>
            <button 
              className="px-6 py-3 rounded-lg font-medium"
              style={{ background: 'var(--tassir-warning)', color: 'white' }}
            >
              Show Warning Toast
            </button>
            <button 
              className="px-6 py-3 rounded-lg font-medium"
              style={{ background: 'var(--tassir-error)', color: 'white' }}
            >
              Show Error Toast
            </button>
            <button 
              className="px-6 py-3 rounded-lg font-medium"
              style={{ background: 'var(--tassir-info)', color: 'white' }}
            >
              Show Info Toast
            </button>
          </div>

          <div className="tassir-card p-4 space-y-3 mt-6">
            <p className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
              Toast Preview:
            </p>
            <div 
              className="p-4 rounded-lg shadow-lg flex items-center gap-3 max-w-sm"
              style={{ background: 'var(--tassir-glass-bg-strong)' }}
            >
              <CheckCircle2 size={20} style={{ color: 'var(--tassir-success)' }} />
              <p className="text-sm flex-1" style={{ color: 'var(--tassir-text-primary)' }}>
                Operation completed successfully
              </p>
              <button style={{ color: 'var(--tassir-text-secondary)' }}>
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
