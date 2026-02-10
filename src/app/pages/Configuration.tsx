import { useState, useEffect } from 'react';
import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { GlassDropdown, DropdownOption } from "../components/GlassDropdown";
import { Modal } from "../components/Modal";
import { toast } from "sonner";
import { 
  Settings, 
  Shield, 
  Bell, 
  Database,
  Users,
  Palette,
  Save,
  RotateCcw,
  Globe,
  Clock,
  Languages,
  CheckCircle,
  AlertTriangle,
  Activity
} from "lucide-react";

const settingsSections = [
  { id: 'general', name: 'General', icon: Settings },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'database', name: 'Database', icon: Database },
  { id: 'users', name: 'User Management', icon: Users },
  { id: 'appearance', name: 'Appearance', icon: Palette },
];

export function Configuration() {
  const [activeSection, setActiveSection] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    cpu: 42,
    memory: 68,
    storage: 54,
  });

  const defaultSettings = {
    systemName: 'Tassir Enterprise Platform',
    timezone: 'UTC',
    language: 'English',
    sessionTimeout: '30',
    twoFactorAuth: true,
    auditLogging: true,
    emailNotifications: true,
    slackIntegration: false,
    maintenanceMode: false,
    autoBackup: true,
  };

  const [settings, setSettings] = useState(defaultSettings);

  // Real-time system monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatus({
        cpu: Math.floor(Math.random() * 30) + 35, // 35-65%
        memory: Math.floor(Math.random() * 20) + 60, // 60-80%
        storage: Math.floor(Math.random() * 10) + 50, // 50-60%
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Track changes
  useEffect(() => {
    const changed = JSON.stringify(settings) !== JSON.stringify(defaultSettings);
    setHasChanges(changed);
  }, [settings]);

  const handleSave = () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setHasChanges(false);
      toast.success("Configuration Saved", {
        description: "All settings have been updated successfully"
      });
    }, 1500);
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setShowResetModal(false);
    setHasChanges(false);
    toast.info("Settings Reset", {
      description: "All configuration restored to default values"
    });
  };

  const handleSettingChange = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
    
    // Show toast for critical settings
    if (key === 'maintenanceMode') {
      toast.warning(
        value ? "Maintenance Mode Enabled" : "Maintenance Mode Disabled",
        {
          description: value 
            ? "System access will be restricted" 
            : "Normal operations resumed"
        }
      );
    }
  };

  const getStatusColor = (value: number) => {
    if (value < 50) return 'var(--tassir-info)';
    if (value < 75) return 'var(--tassir-orange)';
    return 'var(--tassir-error)';
  };

  // Dropdown options
  const timezoneOptions: DropdownOption[] = [
    { value: 'UTC', label: 'UTC', icon: <Globe className="w-4 h-4" /> },
    { value: 'EST', label: 'Eastern Time', icon: <Clock className="w-4 h-4" /> },
    { value: 'PST', label: 'Pacific Time', icon: <Clock className="w-4 h-4" /> },
    { value: 'GMT', label: 'GMT', icon: <Globe className="w-4 h-4" /> },
  ];

  const languageOptions: DropdownOption[] = [
    { value: 'English', label: 'English', icon: <Languages className="w-4 h-4" /> },
    { value: 'Spanish', label: 'Spanish', icon: <Languages className="w-4 h-4" /> },
    { value: 'French', label: 'French', icon: <Languages className="w-4 h-4" /> },
    { value: 'German', label: 'German', icon: <Languages className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ color: 'var(--tassir-navy)' }}>System Configuration</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            Manage system settings, security, and operational parameters
          </p>
        </div>
        <div className="flex items-center gap-3">
          {hasChanges && (
            <div 
              className="px-3 py-1.5 rounded-lg flex items-center gap-2"
              style={{ background: 'rgba(255, 131, 41, 0.1)', border: '1px solid var(--tassir-orange)' }}
            >
              <AlertTriangle className="w-3.5 h-3.5" style={{ color: 'var(--tassir-orange)' }} />
              <span className="text-xs" style={{ color: 'var(--tassir-orange)', fontWeight: 500 }}>
                Unsaved Changes
              </span>
            </div>
          )}
          <TassirButton 
            variant="ghost" 
            size="sm"
            onClick={() => setShowResetModal(true)}
            disabled={!hasChanges}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </TassirButton>
          <TassirButton 
            variant="primary" 
            size="sm"
            onClick={handleSave}
            disabled={!hasChanges || saving}
          >
            {saving ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </TassirButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div>
          <GlassCard>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>
              Settings
            </h3>
            <div className="space-y-1">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all"
                    style={{
                      background: activeSection === section.id 
                        ? 'rgba(15, 29, 74, 0.08)' 
                        : 'transparent',
                      color: activeSection === section.id 
                        ? 'var(--tassir-navy)' 
                        : 'var(--tassir-text-secondary)',
                      fontWeight: activeSection === section.id ? 500 : 400,
                      borderLeft: activeSection === section.id 
                        ? '3px solid var(--tassir-orange)' 
                        : '3px solid transparent',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{section.name}</span>
                  </button>
                );
              })}
            </div>
          </GlassCard>

          {/* System Status */}
          <GlassCard className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h4 style={{ color: 'var(--tassir-navy)' }}>
                System Status
              </h4>
              <Activity className="w-4 h-4 animate-pulse" style={{ color: 'var(--tassir-success)' }} />
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    CPU Usage
                  </span>
                  <span className="text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {systemStatus.cpu}%
                  </span>
                </div>
                <div 
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.cpu}%`, background: getStatusColor(systemStatus.cpu) }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    Memory
                  </span>
                  <span className="text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {systemStatus.memory}%
                  </span>
                </div>
                <div 
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.memory}%`, background: getStatusColor(systemStatus.memory) }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    Storage
                  </span>
                  <span className="text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {systemStatus.storage}%
                  </span>
                </div>
                <div 
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.storage}%`, background: getStatusColor(systemStatus.storage) }}
                  />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {activeSection === 'general' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                General Settings
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    System Name
                  </label>
                  <input
                    type="text"
                    value={settings.systemName}
                    onChange={(e) => handleSettingChange('systemName', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                    style={{
                      borderColor: 'var(--tassir-glass-border)',
                      background: 'white',
                      color: 'var(--tassir-navy)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Timezone
                    </label>
                    <GlassDropdown
                      value={settings.timezone}
                      onChange={(value) => handleSettingChange('timezone', value)}
                      options={timezoneOptions}
                    />
                  </div>

                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Language
                    </label>
                    <GlassDropdown
                      value={settings.language}
                      onChange={(value) => handleSettingChange('language', value)}
                      options={languageOptions}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Session Timeout (minutes)
                  </label>
                  <input
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                    style={{
                      borderColor: 'var(--tassir-glass-border)',
                      background: 'white',
                      color: 'var(--tassir-navy)',
                    }}
                  />
                </div>

                <div 
                  className="p-4 rounded-lg border-l-4"
                  style={{ 
                    background: 'rgba(255, 131, 41, 0.05)',
                    borderColor: 'var(--tassir-orange)'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Maintenance Mode
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Enable maintenance mode to restrict system access
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.maintenanceMode}
                        onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.maintenanceMode ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'security' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Security Settings
              </h3>
              <div className="space-y-5">
                <div 
                  className="p-4 rounded-lg border"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Two-Factor Authentication
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Require 2FA for all user accounts
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.twoFactorAuth}
                        onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.twoFactorAuth ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div 
                  className="p-4 rounded-lg border"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Audit Logging
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Track all system activities and user actions
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.auditLogging}
                        onChange={(e) => handleSettingChange('auditLogging', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.auditLogging ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div 
                  className="p-5 rounded-lg"
                  style={{ background: 'rgba(66, 0, 166, 0.05)', border: '1px solid rgba(66, 0, 166, 0.15)' }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <Shield className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        AI-Powered Security Monitoring
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                        Advanced threat detection and anomaly identification using machine learning
                      </div>
                    </div>
                  </div>
                  <TassirButton 
                    variant="primary" 
                    size="sm"
                    onClick={() => toast.info("AI Security", { description: "Opening AI security configuration..." })}
                  >
                    Configure AI Security
                  </TassirButton>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'notifications' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Notification Settings
              </h3>
              <div className="space-y-5">
                <div 
                  className="p-4 rounded-lg border"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Email Notifications
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Send email alerts for system events
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.emailNotifications ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div 
                  className="p-4 rounded-lg border"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Slack Integration
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Push notifications to Slack channels
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.slackIntegration}
                        onChange={(e) => handleSettingChange('slackIntegration', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.slackIntegration ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'database' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Database Configuration
              </h3>
              <div className="space-y-5">
                <div 
                  className="p-4 rounded-lg border"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        Automatic Backup
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        Daily automated database backups at 02:00 UTC
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoBackup}
                        onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: settings.autoBackup ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div 
                    className="p-4 rounded-lg text-center"
                    style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                  >
                    <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                      Last Backup
                    </div>
                    <div className="text-lg font-semibold" style={{ color: 'var(--tassir-success)' }}>
                      2 hours ago
                    </div>
                  </div>
                  <div 
                    className="p-4 rounded-lg text-center"
                    style={{ background: 'rgba(15, 29, 74, 0.05)', border: '1px solid var(--tassir-glass-border)' }}
                  >
                    <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                      Backup Size
                    </div>
                    <div className="text-lg font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      8.4 GB
                    </div>
                  </div>
                </div>

                <TassirButton 
                  variant="accent" 
                  className="w-full"
                  onClick={() => {
                    toast.promise(
                      new Promise((resolve) => setTimeout(resolve, 3000)),
                      {
                        loading: 'Initiating manual backup...',
                        success: 'Database backup completed successfully',
                        error: 'Backup failed - please try again'
                      }
                    );
                  }}
                >
                  <Database className="w-4 h-4 mr-2" />
                  Run Manual Backup Now
                </TassirButton>
              </div>
            </GlassCard>
          )}
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset Configuration?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ background: 'rgba(255, 131, 41, 0.1)', border: '1px solid var(--tassir-orange)' }}
          >
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-orange)' }} />
            <div>
              <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                This action will reset all configuration
              </div>
              <div className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                All current settings will be restored to their default values. This action cannot be undone.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <TassirButton variant="ghost" onClick={() => setShowResetModal(false)}>
              Cancel
            </TassirButton>
            <TassirButton variant="accent" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </TassirButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}