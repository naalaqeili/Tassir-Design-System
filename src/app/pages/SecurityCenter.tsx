import { useState, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';
import { GlassInput, GlassSelect } from '../components/GlassInput';
import { 
  Shield,
  Lock,
  Unlock,
  Key,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  Settings,
  Users,
  Globe,
  Clock,
  FileText,
  Activity,
  Bell,
  RefreshCw,
  Download,
  Upload,
  Search,
  Filter,
  Fingerprint,
  Smartphone,
  Mail,
  Database,
  Server,
  Wifi,
  WifiOff,
  ShieldCheck,
  ShieldAlert,
  ShieldOff,
  Ban,
  UserX
} from 'lucide-react';
import { toast } from 'sonner';

interface SecurityPolicy {
  id: string;
  name: string;
  category: 'authentication' | 'authorization' | 'encryption' | 'network' | 'compliance';
  enabled: boolean;
  enforceLevel: 'strict' | 'moderate' | 'permissive';
  description: string;
  lastModified: Date;
  modifiedBy: string;
}

interface SecurityEvent {
  id: string;
  timestamp: Date;
  eventType: 'login_attempt' | 'permission_denied' | 'suspicious_activity' | 'policy_violation' | 'breach_attempt';
  severity: 'critical' | 'high' | 'medium' | 'low';
  user: string;
  ipAddress: string;
  description: string;
  blocked: boolean;
}

interface ThreatIntel {
  type: 'blocked_ip' | 'malicious_pattern' | 'failed_auth' | 'anomaly';
  count: number;
  lastOccurrence: Date;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

const mockPolicies: SecurityPolicy[] = [
  {
    id: 'POL-001',
    name: 'Multi-Factor Authentication',
    category: 'authentication',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Require MFA for all user accounts',
    lastModified: new Date('2026-01-15'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-002',
    name: 'Password Complexity',
    category: 'authentication',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Minimum 12 characters, mixed case, numbers, special characters',
    lastModified: new Date('2026-01-15'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-003',
    name: 'Session Timeout',
    category: 'authentication',
    enabled: true,
    enforceLevel: 'moderate',
    description: 'Auto-logout after 30 minutes of inactivity',
    lastModified: new Date('2026-01-20'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-004',
    name: 'Role-Based Access Control',
    category: 'authorization',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Enforce granular permissions based on user roles',
    lastModified: new Date('2026-01-10'),
    modifiedBy: 'Admin'
  },
  {
    id: 'POL-005',
    name: 'Data Encryption at Rest',
    category: 'encryption',
    enabled: true,
    enforceLevel: 'strict',
    description: 'AES-256 encryption for all stored data',
    lastModified: new Date('2025-12-01'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-006',
    name: 'TLS/SSL Enforcement',
    category: 'encryption',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Require TLS 1.3 for all connections',
    lastModified: new Date('2025-12-01'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-007',
    name: 'IP Whitelisting',
    category: 'network',
    enabled: false,
    enforceLevel: 'moderate',
    description: 'Restrict access to approved IP ranges',
    lastModified: new Date('2026-01-25'),
    modifiedBy: 'Network Admin'
  },
  {
    id: 'POL-008',
    name: 'Rate Limiting',
    category: 'network',
    enabled: true,
    enforceLevel: 'moderate',
    description: 'Limit API requests to 1000 per minute per user',
    lastModified: new Date('2026-01-28'),
    modifiedBy: 'Security Admin'
  },
  {
    id: 'POL-009',
    name: 'Audit Logging',
    category: 'compliance',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Log all security-relevant events for 7 years',
    lastModified: new Date('2025-11-15'),
    modifiedBy: 'Compliance Officer'
  },
  {
    id: 'POL-010',
    name: 'Data Retention',
    category: 'compliance',
    enabled: true,
    enforceLevel: 'strict',
    description: 'Automatic deletion of data older than retention period',
    lastModified: new Date('2025-11-15'),
    modifiedBy: 'Compliance Officer'
  }
];

const mockSecurityEvents: SecurityEvent[] = [
  {
    id: 'EVT-001',
    timestamp: new Date('2026-02-04T14:35:22Z'),
    eventType: 'suspicious_activity',
    severity: 'high',
    user: 'unknown',
    ipAddress: '203.45.123.89',
    description: 'Multiple failed login attempts from suspicious location',
    blocked: true
  },
  {
    id: 'EVT-002',
    timestamp: new Date('2026-02-04T14:28:15Z'),
    eventType: 'permission_denied',
    severity: 'medium',
    user: 'maria.rodriguez@tassir.gov',
    ipAddress: '192.168.1.78',
    description: 'Attempted access to restricted executive dashboard',
    blocked: true
  },
  {
    id: 'EVT-003',
    timestamp: new Date('2026-02-04T14:15:44Z'),
    eventType: 'policy_violation',
    severity: 'low',
    user: 'david.lee@tassir.gov',
    ipAddress: '192.168.1.92',
    description: 'Password does not meet complexity requirements',
    blocked: true
  },
  {
    id: 'EVT-004',
    timestamp: new Date('2026-02-04T14:05:33Z'),
    eventType: 'breach_attempt',
    severity: 'critical',
    user: 'unknown',
    ipAddress: '185.220.101.45',
    description: 'SQL injection attempt detected and blocked',
    blocked: true
  },
  {
    id: 'EVT-005',
    timestamp: new Date('2026-02-04T13:55:12Z'),
    eventType: 'login_attempt',
    severity: 'medium',
    user: 'admin',
    ipAddress: '198.51.100.42',
    description: 'Failed admin login from unrecognized location',
    blocked: true
  }
];

const categoryColors = {
  authentication: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  authorization: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  encryption: 'bg-green-500/20 text-green-400 border-green-500/30',
  network: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  compliance: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
};

const enforceLevelColors = {
  strict: 'bg-red-500/20 text-red-400 border-red-500/30',
  moderate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  permissive: 'bg-green-500/20 text-green-400 border-green-500/30'
};

const severityColors = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
};

const eventTypeIcons = {
  login_attempt: Lock,
  permission_denied: Ban,
  suspicious_activity: AlertTriangle,
  policy_violation: ShieldAlert,
  breach_attempt: ShieldOff
};

export function SecurityCenter() {
  const [activeTab, setActiveTab] = useState<'overview' | 'policies' | 'events' | 'threats'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [policies, setPolicies] = useState<SecurityPolicy[]>(mockPolicies);
  const [showFilters, setShowFilters] = useState(false);

  const stats = useMemo(() => {
    const totalPolicies = policies.length;
    const activePolicies = policies.filter(p => p.enabled).length;
    const criticalEvents = mockSecurityEvents.filter(e => e.severity === 'critical').length;
    const blockedThreats = mockSecurityEvents.filter(e => e.blocked).length;

    return { totalPolicies, activePolicies, criticalEvents, blockedThreats };
  }, [policies]);

  const filteredPolicies = useMemo(() => {
    return policies.filter(policy => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          policy.name.toLowerCase().includes(query) ||
          policy.description.toLowerCase().includes(query) ||
          policy.id.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      if (selectedCategory !== 'all' && policy.category !== selectedCategory) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, policies]);

  const filteredEvents = useMemo(() => {
    return mockSecurityEvents.filter(event => {
      if (selectedSeverity !== 'all' && event.severity !== selectedSeverity) {
        return false;
      }
      return true;
    });
  }, [selectedSeverity]);

  const handleTogglePolicy = (policyId: string) => {
    setPolicies(prev => prev.map(policy => 
      policy.id === policyId 
        ? { ...policy, enabled: !policy.enabled, lastModified: new Date(), modifiedBy: 'Current User' }
        : policy
    ));
    
    const policy = policies.find(p => p.id === policyId);
    if (policy) {
      toast.success(`Policy "${policy.name}" ${policy.enabled ? 'disabled' : 'enabled'}`, {
        description: 'Security policy updated successfully'
      });
    }
  };

  const threatIntel: ThreatIntel[] = [
    {
      type: 'blocked_ip',
      count: 47,
      lastOccurrence: new Date('2026-02-04T14:35:00Z'),
      severity: 'high'
    },
    {
      type: 'failed_auth',
      count: 23,
      lastOccurrence: new Date('2026-02-04T14:28:00Z'),
      severity: 'medium'
    },
    {
      type: 'malicious_pattern',
      count: 12,
      lastOccurrence: new Date('2026-02-04T14:15:00Z'),
      severity: 'critical'
    },
    {
      type: 'anomaly',
      count: 8,
      lastOccurrence: new Date('2026-02-04T13:55:00Z'),
      severity: 'medium'
    }
  ];

  return (
    <div className="min-h-screen" style={{ 
      background: 'linear-gradient(to bottom, var(--color-background-primary), var(--color-background-secondary))' 
    }}>
      <div className="p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-light mb-2" style={{ color: 'var(--color-primary)' }}>
              Security Center
            </h1>
            <p className="text-sm opacity-70">
              Centralized security management, policies, and threat monitoring
            </p>
          </div>
          <div className="flex items-center gap-3">
            <TassirButton
              variant="outline"
              onClick={() => toast.info('Generating security report')}
              icon={<Download className="w-4 h-4" />}
            >
              Export Report
            </TassirButton>
            <TassirButton
              variant="primary"
              onClick={() => toast.info('Opening security settings')}
              icon={<Settings className="w-4 h-4" />}
            >
              Configure
            </TassirButton>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <ShieldCheck className="w-8 h-8 text-green-400 opacity-80" />
              <span className="text-2xl font-light text-green-400">{stats.activePolicies}</span>
            </div>
            <p className="text-sm opacity-70">Active Policies</p>
            <p className="text-xs opacity-50 mt-1">of {stats.totalPolicies} total</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-red-400 opacity-80" />
              <span className="text-2xl font-light text-red-400">{stats.criticalEvents}</span>
            </div>
            <p className="text-sm opacity-70">Critical Events</p>
            <p className="text-xs opacity-50 mt-1">Last 24 hours</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <ShieldAlert className="w-8 h-8 opacity-50" style={{ color: 'var(--color-accent)' }} />
              <span className="text-2xl font-light" style={{ color: 'var(--color-accent)' }}>
                {stats.blockedThreats}
              </span>
            </div>
            <p className="text-sm opacity-70">Threats Blocked</p>
            <p className="text-xs opacity-50 mt-1">Auto-mitigated</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 opacity-50" style={{ color: 'var(--color-primary)' }} />
              <span className="text-2xl font-light">99.8%</span>
            </div>
            <p className="text-sm opacity-70">Security Score</p>
            <p className="text-xs opacity-50 mt-1">Industry leading</p>
          </GlassCard>
        </div>

        {/* Tabs */}
        <GlassCard className="p-2">
          <div className="flex gap-2">
            {[
              { id: 'overview', label: 'Overview', icon: Shield },
              { id: 'policies', label: 'Policies', icon: FileText },
              { id: 'events', label: 'Security Events', icon: AlertTriangle },
              { id: 'threats', label: 'Threat Intel', icon: Activity }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-white/10 border border-white/20'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Security Status */}
              <GlassCard className="p-6">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  Security Posture
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Authentication Security</span>
                      <span className="text-sm font-medium text-green-400">Excellent</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: '95%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Network Security</span>
                      <span className="text-sm font-medium text-green-400">Strong</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: '88%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Data Protection</span>
                      <span className="text-sm font-medium text-yellow-400">Good</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400" style={{ width: '76%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Compliance</span>
                      <span className="text-sm font-medium text-green-400">Compliant</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Recent Activity */}
              <GlassCard className="p-6">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Security Activity
                </h3>
                <div className="space-y-3">
                  {mockSecurityEvents.slice(0, 5).map(event => {
                    const Icon = eventTypeIcons[event.eventType];
                    return (
                      <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                        <Icon className="w-4 h-4 mt-0.5 opacity-70" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{event.description}</p>
                          <p className="text-xs opacity-50 mt-1">
                            {event.user} • {event.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${severityColors[event.severity]}`}>
                          {event.severity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            {/* Compliance Status */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-medium mb-4">Compliance Framework Status</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'FISMA', status: 'Compliant', score: 98 },
                  { name: 'NIST 800-53', status: 'Compliant', score: 96 },
                  { name: 'FedRAMP', status: 'Compliant', score: 94 }
                ].map(framework => (
                  <div key={framework.name} className="p-4 rounded-lg bg-white/5 border border-green-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{framework.name}</span>
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-sm opacity-70 mb-2">{framework.status}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-green-400" style={{ width: `${framework.score}%` }} />
                      </div>
                      <span className="text-xs font-medium text-green-400">{framework.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === 'policies' && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <GlassCard className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-50" />
                  <GlassInput
                    placeholder="Search policies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12"
                  />
                </div>
                <GlassSelect
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-64"
                >
                  <option value="all">All Categories</option>
                  <option value="authentication">Authentication</option>
                  <option value="authorization">Authorization</option>
                  <option value="encryption">Encryption</option>
                  <option value="network">Network</option>
                  <option value="compliance">Compliance</option>
                </GlassSelect>
              </div>
              <div className="mt-2 text-sm opacity-70">
                Showing {filteredPolicies.length} of {policies.length} policies
              </div>
            </GlassCard>

            {/* Policies List */}
            <GlassCard>
              <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {filteredPolicies.map(policy => (
                  <div key={policy.id} className="p-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-medium">{policy.name}</h3>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border capitalize ${categoryColors[policy.category]}`}>
                            {policy.category}
                          </span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border capitalize ${enforceLevelColors[policy.enforceLevel]}`}>
                            {policy.enforceLevel}
                          </span>
                        </div>
                        <p className="text-sm opacity-70 mb-3">{policy.description}</p>
                        <p className="text-xs opacity-50">
                          Last modified: {policy.lastModified.toLocaleDateString()} by {policy.modifiedBy}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <button
                          onClick={() => handleTogglePolicy(policy.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            policy.enabled ? 'bg-green-500' : 'bg-gray-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              policy.enabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                        <TassirButton
                          variant="outline"
                          onClick={() => toast.info(`Editing policy: ${policy.name}`)}
                          icon={<Settings className="w-4 h-4" />}
                        >
                          Configure
                        </TassirButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* Security Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            {/* Filters */}
            <GlassCard className="p-4">
              <div className="flex items-center gap-4">
                <GlassSelect
                  value={selectedSeverity}
                  onChange={(e) => setSelectedSeverity(e.target.value)}
                  className="w-64"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </GlassSelect>
                <div className="flex-1" />
                <TassirButton
                  variant="outline"
                  onClick={() => toast.info('Refreshing security events')}
                  icon={<RefreshCw className="w-4 h-4" />}
                >
                  Refresh
                </TassirButton>
              </div>
            </GlassCard>

            {/* Events List */}
            <GlassCard>
              <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {filteredEvents.map(event => {
                  const Icon = eventTypeIcons[event.eventType];
                  return (
                    <div key={event.id} className="p-6 hover:bg-white/5 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg border ${severityColors[event.severity]}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border uppercase ${severityColors[event.severity]}`}>
                              {event.severity}
                            </span>
                            <span className="text-sm opacity-70">{event.timestamp.toLocaleString()}</span>
                            {event.blocked && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                                Blocked
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium mb-2">{event.description}</p>
                          <div className="flex items-center gap-4 text-xs opacity-50">
                            <span>User: {event.user}</span>
                            <span>IP: {event.ipAddress}</span>
                            <span>Type: {event.eventType.replace('_', ' ')}</span>
                          </div>
                        </div>
                        <TassirButton
                          variant="outline"
                          onClick={() => toast.info('Viewing event details')}
                          icon={<Eye className="w-4 h-4" />}
                        >
                          Details
                        </TassirButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        )}

        {/* Threat Intel Tab */}
        {activeTab === 'threats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {threatIntel.map((threat, index) => (
                <GlassCard key={index} className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-2xl font-light ${
                      threat.severity === 'critical' ? 'text-red-400' :
                      threat.severity === 'high' ? 'text-orange-400' :
                      'text-yellow-400'
                    }`}>
                      {threat.count}
                    </span>
                    <ShieldAlert className="w-8 h-8 opacity-50" />
                  </div>
                  <p className="text-sm font-medium mb-1 capitalize">{threat.type.replace('_', ' ')}</p>
                  <p className="text-xs opacity-50">
                    Last: {threat.lastOccurrence.toLocaleTimeString()}
                  </p>
                </GlassCard>
              ))}
            </div>

            <GlassCard className="p-6">
              <h3 className="text-lg font-medium mb-4">Threat Intelligence Feed</h3>
              <div className="space-y-3">
                <p className="text-sm opacity-70">
                  Real-time threat intelligence is actively monitoring for:
                </p>
                <ul className="space-y-2">
                  {[
                    'Known malicious IP addresses',
                    'Suspicious login patterns',
                    'SQL injection attempts',
                    'Cross-site scripting (XSS) attacks',
                    'DDoS attack patterns',
                    'Brute force attempts',
                    'Zero-day exploit signatures'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
