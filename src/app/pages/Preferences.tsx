import { useState } from 'react';
import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { GlassInput } from "../components/GlassInput";
import { GlassDropdown, DropdownOption } from "../components/GlassDropdown";
import { 
  User, 
  Bell, 
  Palette, 
  Shield,
  Globe,
  Monitor,
  Save,
  Check,
  Crown,
  Briefcase,
  BarChart3,
  Settings as SettingsIcon,
  Clock,
  Calendar,
  Languages,
  FileText
} from "lucide-react";

const settingsSections = [
  { id: 'profile', name: 'Profile', icon: User },
  { id: 'role', name: 'Role & Permissions', icon: Crown },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'appearance', name: 'Appearance', icon: Palette },
  { id: 'privacy', name: 'Privacy & Security', icon: Shield },
  { id: 'preferences', name: 'System Preferences', icon: Monitor },
];

const roles = [
  {
    id: 'executive',
    title: 'Executive Leadership',
    description: 'Strategic oversight with high-level KPIs and organizational metrics',
    icon: Crown,
    permissions: ['View all dashboards', 'Access executive reports', 'Approve strategic decisions', 'View financial data'],
  },
  {
    id: 'operations',
    title: 'Operations Manager',
    description: 'Workflow management, resource allocation, and process optimization',
    icon: Briefcase,
    permissions: ['Manage workflows', 'Assign tasks', 'Monitor operations', 'Generate reports'],
  },
  {
    id: 'analyst',
    title: 'Data Analyst',
    description: 'Advanced analytics, reporting, and data-driven insights',
    icon: BarChart3,
    permissions: ['Access analytics', 'Create reports', 'Export data', 'View all metrics'],
  },
  {
    id: 'admin',
    title: 'System Administrator',
    description: 'Full system access, configuration, and user management',
    icon: SettingsIcon,
    permissions: ['Full system access', 'User management', 'System configuration', 'Security settings'],
  },
];

export function Preferences() {
  const [activeSection, setActiveSection] = useState('profile');
  const [selectedRole, setSelectedRole] = useState('operations');
  const [saved, setSaved] = useState(false);

  const [preferences, setPreferences] = useState({
    // Profile
    fullName: 'Sarah Anderson',
    jobTitle: 'Operations Manager',
    department: 'Strategic Operations',
    email: 'sarah.anderson@tassir.gov',
    phone: '+1 (555) 123-4567',
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    workflowAlerts: true,
    aiInsights: true,
    weeklyDigest: true,
    
    // Appearance
    theme: 'light',
    compactMode: false,
    reduceMotion: false,
    
    // Privacy
    twoFactorAuth: true,
    sessionTimeout: '30',
    activityLogging: true,
    
    // System Preferences
    language: 'en',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
    defaultView: 'dashboard',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Dropdown options
  const sessionTimeoutOptions: DropdownOption[] = [
    { value: '15', label: '15 minutes', icon: <Clock className="w-4 h-4" /> },
    { value: '30', label: '30 minutes', icon: <Clock className="w-4 h-4" /> },
    { value: '60', label: '1 hour', icon: <Clock className="w-4 h-4" /> },
    { value: '120', label: '2 hours', icon: <Clock className="w-4 h-4" /> },
  ];

  const languageOptions: DropdownOption[] = [
    { value: 'en', label: 'English', icon: <Languages className="w-4 h-4" /> },
    { value: 'es', label: 'Spanish', icon: <Languages className="w-4 h-4" /> },
    { value: 'fr', label: 'French', icon: <Languages className="w-4 h-4" /> },
    { value: 'de', label: 'German', icon: <Languages className="w-4 h-4" /> },
  ];

  const timezoneOptions: DropdownOption[] = [
    { value: 'UTC', label: 'UTC', icon: <Globe className="w-4 h-4" /> },
    { value: 'EST', label: 'Eastern Time', icon: <Globe className="w-4 h-4" /> },
    { value: 'PST', label: 'Pacific Time', icon: <Globe className="w-4 h-4" /> },
    { value: 'GMT', label: 'GMT', icon: <Globe className="w-4 h-4" /> },
  ];

  const dateFormatOptions: DropdownOption[] = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY', icon: <Calendar className="w-4 h-4" /> },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY', icon: <Calendar className="w-4 h-4" /> },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD', icon: <Calendar className="w-4 h-4" /> },
  ];

  const defaultViewOptions: DropdownOption[] = [
    { value: 'dashboard', label: 'Dashboard', icon: <Monitor className="w-4 h-4" /> },
    { value: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { value: 'workflows', label: 'Workflows', icon: <Briefcase className="w-4 h-4" /> },
    { value: 'reports', label: 'Reports', icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ color: 'var(--tassir-navy)' }}>User Preferences</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            Customize your experience and manage account settings
          </p>
        </div>
        <TassirButton variant="primary" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </TassirButton>
      </div>

      {saved && (
        <div 
          className="p-4 rounded-lg flex items-center gap-3"
          style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
        >
          <Check className="w-5 h-5" style={{ color: 'var(--tassir-success)' }} />
          <span style={{ color: 'var(--tassir-success)', fontWeight: 500 }}>
            Preferences saved successfully
          </span>
        </div>
      )}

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
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {activeSection === 'profile' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Profile Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-center gap-6 mb-6">
                  <div 
                    className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-semibold"
                    style={{ 
                      background: 'linear-gradient(135deg, var(--tassir-navy), var(--tassir-purple))',
                      color: 'white'
                    }}
                  >
                    SA
                  </div>
                  <div>
                    <TassirButton variant="secondary" size="sm">
                      Upload Photo
                    </TassirButton>
                    <p className="text-xs mt-2" style={{ color: 'var(--tassir-text-muted)' }}>
                      JPG, PNG or GIF. Max size 2MB.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Full Name
                    </label>
                    <GlassInput
                      type="text"
                      value={preferences.fullName}
                      onChange={(e) => setPreferences({ ...preferences, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Job Title
                    </label>
                    <GlassInput
                      type="text"
                      value={preferences.jobTitle}
                      onChange={(e) => setPreferences({ ...preferences, jobTitle: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Department
                  </label>
                  <GlassInput
                    type="text"
                    value={preferences.department}
                    onChange={(e) => setPreferences({ ...preferences, department: e.target.value })}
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
                      Email Address
                    </label>
                    <GlassInput
                      type="email"
                      value={preferences.email}
                      onChange={(e) => setPreferences({ ...preferences, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Phone Number
                    </label>
                    <GlassInput
                      type="tel"
                      value={preferences.phone}
                      onChange={(e) => setPreferences({ ...preferences, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'role' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Role & Permissions
              </h3>
              <p className="text-sm mb-6" style={{ color: 'var(--tassir-text-secondary)' }}>
                Your role determines which features and data you can access. Contact your administrator to change your role.
              </p>

              <div className="space-y-4">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.id;
                  
                  return (
                    <div
                      key={role.id}
                      className="p-5 rounded-lg border-2 cursor-pointer transition-all"
                      style={{
                        borderColor: isSelected ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)',
                        background: isSelected ? 'rgba(15, 29, 74, 0.04)' : 'white',
                      }}
                      onClick={() => setSelectedRole(role.id)}
                    >
                      <div className="flex items-start gap-4">
                        <div 
                          className="p-3 rounded-lg"
                          style={{ background: isSelected ? 'rgba(15, 29, 74, 0.1)' : 'rgba(15, 29, 74, 0.05)' }}
                        >
                          <Icon className="w-6 h-6" style={{ color: 'var(--tassir-navy)' }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 style={{ color: 'var(--tassir-navy)' }}>{role.title}</h4>
                            {isSelected && (
                              <div 
                                className="text-xs px-2 py-1 rounded"
                                style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--tassir-success)', fontWeight: 500 }}
                              >
                                Current Role
                              </div>
                            )}
                          </div>
                          <p className="text-sm mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
                            {role.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {role.permissions.map((permission, idx) => (
                              <div 
                                key={idx}
                                className="text-xs px-2 py-1 rounded"
                                style={{ background: 'rgba(15, 29, 74, 0.06)', color: 'var(--tassir-text-secondary)' }}
                              >
                                {permission}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          )}

          {activeSection === 'notifications' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Notification Preferences
              </h3>
              <div className="space-y-5">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive email updates for important events' },
                  { key: 'pushNotifications', label: 'Push Notifications', description: 'Browser notifications for real-time alerts' },
                  { key: 'workflowAlerts', label: 'Workflow Alerts', description: 'Notifications when workflows require your attention' },
                  { key: 'aiInsights', label: 'AI Insights', description: 'Receive AI-powered recommendations and anomaly alerts' },
                  { key: 'weeklyDigest', label: 'Weekly Digest', description: 'Summary email of your activity and key metrics' },
                ].map((item) => (
                  <div 
                    key={item.key}
                    className="p-4 rounded-lg border flex items-center justify-between"
                    style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                  >
                    <div>
                      <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                        {item.label}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                        {item.description}
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={preferences[item.key as keyof typeof preferences] as boolean}
                        onChange={(e) => setPreferences({ ...preferences, [item.key]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div 
                        className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                        style={{ 
                          background: preferences[item.key as keyof typeof preferences] ? 'var(--tassir-navy)' : '#CBD5E1'
                        }}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {activeSection === 'appearance' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Appearance Settings
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Theme
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {['light', 'dark', 'auto'].map((theme) => (
                      <button
                        key={theme}
                        onClick={() => setPreferences({ ...preferences, theme })}
                        className="p-4 rounded-lg border-2 capitalize"
                        style={{
                          borderColor: preferences.theme === theme ? 'var(--tassir-navy)' : 'var(--tassir-glass-border)',
                          background: preferences.theme === theme ? 'rgba(15, 29, 74, 0.04)' : 'white',
                          color: preferences.theme === theme ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
                          fontWeight: preferences.theme === theme ? 500 : 400,
                        }}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                <div 
                  className="p-4 rounded-lg border flex items-center justify-between"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div>
                    <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      Compact Mode
                    </div>
                    <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                      Reduce spacing for denser information display
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.compactMode}
                      onChange={(e) => setPreferences({ ...preferences, compactMode: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div 
                      className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                      style={{ 
                        background: preferences.compactMode ? 'var(--tassir-navy)' : '#CBD5E1'
                      }}
                    />
                  </label>
                </div>

                <div 
                  className="p-4 rounded-lg border flex items-center justify-between"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div>
                    <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      Reduce Motion
                    </div>
                    <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                      Minimize animations and transitions
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.reduceMotion}
                      onChange={(e) => setPreferences({ ...preferences, reduceMotion: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div 
                      className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                      style={{ 
                        background: preferences.reduceMotion ? 'var(--tassir-navy)' : '#CBD5E1'
                      }}
                    />
                  </label>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'privacy' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                Privacy & Security
              </h3>
              <div className="space-y-5">
                <div 
                  className="p-4 rounded-lg border flex items-center justify-between"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div>
                    <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      Two-Factor Authentication
                    </div>
                    <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                      Add an extra layer of security to your account
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.twoFactorAuth}
                      onChange={(e) => setPreferences({ ...preferences, twoFactorAuth: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div 
                      className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                      style={{ 
                        background: preferences.twoFactorAuth ? 'var(--tassir-navy)' : '#CBD5E1'
                      }}
                    />
                  </label>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Session Timeout (minutes)
                  </label>
                  <GlassDropdown
                    value={preferences.sessionTimeout}
                    onChange={(value) => setPreferences({ ...preferences, sessionTimeout: value })}
                    options={sessionTimeoutOptions}
                  />
                </div>

                <div 
                  className="p-4 rounded-lg border flex items-center justify-between"
                  style={{ borderColor: 'var(--tassir-glass-border)', background: 'rgba(255, 255, 255, 0.5)' }}
                >
                  <div>
                    <div className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      Activity Logging
                    </div>
                    <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                      Track your account activity for security audits
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.activityLogging}
                      onChange={(e) => setPreferences({ ...preferences, activityLogging: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div 
                      className="w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
                      style={{ 
                        background: preferences.activityLogging ? 'var(--tassir-navy)' : '#CBD5E1'
                      }}
                    />
                  </label>
                </div>
              </div>
            </GlassCard>
          )}

          {activeSection === 'preferences' && (
            <GlassCard>
              <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
                System Preferences
              </h3>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Language
                    </label>
                    <GlassDropdown
                      value={preferences.language}
                      onChange={(value) => setPreferences({ ...preferences, language: value })}
                      options={languageOptions}
                    />
                  </div>

                  <div>
                    <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Timezone
                    </label>
                    <GlassDropdown
                      value={preferences.timezone}
                      onChange={(value) => setPreferences({ ...preferences, timezone: value })}
                      options={timezoneOptions}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Date Format
                  </label>
                  <GlassDropdown
                    value={preferences.dateFormat}
                    onChange={(value) => setPreferences({ ...preferences, dateFormat: value })}
                    options={dateFormatOptions}
                  />
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Default View on Login
                  </label>
                  <GlassDropdown
                    value={preferences.defaultView}
                    onChange={(value) => setPreferences({ ...preferences, defaultView: value })}
                    options={defaultViewOptions}
                  />
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}