import { useState, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';
import { GlassInput, GlassSelect } from '../components/GlassInput';
import { 
  FileText, 
  Download, 
  Filter, 
  Search,
  Calendar,
  User,
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  Clock,
  Database,
  Settings,
  Lock,
  Unlock,
  Eye,
  Edit2,
  Trash2,
  Plus,
  Upload,
  LogOut,
  LogIn,
  UserPlus,
  UserMinus,
  RefreshCw,
  FileCheck
} from 'lucide-react';
import { toast } from 'sonner';

interface AuditEntry {
  id: string;
  timestamp: Date;
  user: string;
  userId: string;
  action: string;
  category: 'authentication' | 'data' | 'security' | 'system' | 'user' | 'configuration';
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  resource: string;
  ipAddress: string;
  details: string;
  status: 'success' | 'failure' | 'warning';
  metadata?: Record<string, any>;
}

const mockAuditData: AuditEntry[] = [
  {
    id: 'AUD-001',
    timestamp: new Date('2026-02-04T14:32:15Z'),
    user: 'Sarah Johnson',
    userId: 'USR-2847',
    action: 'User Login',
    category: 'authentication',
    severity: 'info',
    resource: 'Authentication System',
    ipAddress: '192.168.1.45',
    details: 'Successful login via SSO',
    status: 'success',
    metadata: { method: 'SSO', duration: '245ms' }
  },
  {
    id: 'AUD-002',
    timestamp: new Date('2026-02-04T14:28:43Z'),
    user: 'Michael Chen',
    userId: 'USR-3921',
    action: 'Data Export',
    category: 'data',
    severity: 'high',
    resource: 'Financial Records Database',
    ipAddress: '192.168.1.67',
    details: 'Exported 15,234 records to CSV format',
    status: 'success',
    metadata: { records: 15234, format: 'CSV', size: '2.4MB' }
  },
  {
    id: 'AUD-003',
    timestamp: new Date('2026-02-04T14:25:12Z'),
    user: 'System Admin',
    userId: 'SYS-0001',
    action: 'Failed Login Attempt',
    category: 'security',
    severity: 'critical',
    resource: 'Admin Console',
    ipAddress: '203.45.123.89',
    details: 'Multiple failed login attempts detected - account locked',
    status: 'failure',
    metadata: { attempts: 5, lockDuration: '30min' }
  },
  {
    id: 'AUD-004',
    timestamp: new Date('2026-02-04T14:20:55Z'),
    user: 'Jennifer Martinez',
    userId: 'USR-4512',
    action: 'Configuration Change',
    category: 'configuration',
    severity: 'medium',
    resource: 'System Settings',
    ipAddress: '192.168.1.23',
    details: 'Updated notification preferences',
    status: 'success',
    metadata: { section: 'Notifications', changes: 3 }
  },
  {
    id: 'AUD-005',
    timestamp: new Date('2026-02-04T14:15:33Z'),
    user: 'Robert Thompson',
    userId: 'USR-7823',
    action: 'User Role Modified',
    category: 'user',
    severity: 'high',
    resource: 'User Management',
    ipAddress: '192.168.1.89',
    details: 'Elevated user permissions from Analyst to Manager',
    status: 'success',
    metadata: { targetUser: 'Emily Davis', oldRole: 'Analyst', newRole: 'Manager' }
  },
  {
    id: 'AUD-006',
    timestamp: new Date('2026-02-04T14:10:22Z'),
    user: 'System',
    userId: 'SYS-AUTO',
    action: 'Database Backup',
    category: 'system',
    severity: 'info',
    resource: 'Production Database',
    ipAddress: '10.0.0.1',
    details: 'Automated backup completed successfully',
    status: 'success',
    metadata: { size: '45.2GB', duration: '12min' }
  },
  {
    id: 'AUD-007',
    timestamp: new Date('2026-02-04T14:05:17Z'),
    user: 'Amanda Wilson',
    userId: 'USR-5634',
    action: 'Record Deletion',
    category: 'data',
    severity: 'high',
    resource: 'Customer Database',
    ipAddress: '192.168.1.45',
    details: 'Deleted archived customer records',
    status: 'success',
    metadata: { records: 127, retention: 'expired' }
  },
  {
    id: 'AUD-008',
    timestamp: new Date('2026-02-04T14:00:08Z'),
    user: 'David Lee',
    userId: 'USR-8921',
    action: 'Security Scan',
    category: 'security',
    severity: 'medium',
    resource: 'Application Security',
    ipAddress: '192.168.1.92',
    details: 'Initiated vulnerability scan',
    status: 'success',
    metadata: { scanType: 'Full', duration: '45min' }
  },
  {
    id: 'AUD-009',
    timestamp: new Date('2026-02-04T13:55:42Z'),
    user: 'Linda Garcia',
    userId: 'USR-2198',
    action: 'API Key Generated',
    category: 'security',
    severity: 'high',
    resource: 'API Management',
    ipAddress: '192.168.1.34',
    details: 'Created new API key with read-only permissions',
    status: 'success',
    metadata: { permissions: 'read-only', expiry: '90days' }
  },
  {
    id: 'AUD-010',
    timestamp: new Date('2026-02-04T13:50:19Z'),
    user: 'System',
    userId: 'SYS-AUTO',
    action: 'Certificate Renewal',
    category: 'system',
    severity: 'medium',
    resource: 'SSL Certificate',
    ipAddress: '10.0.0.1',
    details: 'SSL certificate auto-renewed for 12 months',
    status: 'success',
    metadata: { domain: 'tassir.gov', validity: '12months' }
  },
  {
    id: 'AUD-011',
    timestamp: new Date('2026-02-04T13:45:55Z'),
    user: 'Thomas Anderson',
    userId: 'USR-4423',
    action: 'File Upload',
    category: 'data',
    severity: 'low',
    resource: 'Document Repository',
    ipAddress: '192.168.1.56',
    details: 'Uploaded compliance report',
    status: 'success',
    metadata: { filename: 'Q4-Compliance-2025.pdf', size: '3.2MB' }
  },
  {
    id: 'AUD-012',
    timestamp: new Date('2026-02-04T13:40:33Z'),
    user: 'Maria Rodriguez',
    userId: 'USR-9876',
    action: 'Permission Denied',
    category: 'security',
    severity: 'medium',
    resource: 'Restricted Area',
    ipAddress: '192.168.1.78',
    details: 'Attempted access to restricted resource without proper authorization',
    status: 'warning',
    metadata: { resource: 'Executive Dashboard', requiredRole: 'Executive' }
  }
];

const categoryIcons = {
  authentication: LogIn,
  data: Database,
  security: Shield,
  system: Settings,
  user: User,
  configuration: Settings
};

const severityColors = {
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  low: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  info: 'text-gray-400 bg-gray-500/10 border-gray-500/20'
};

const statusIcons = {
  success: CheckCircle2,
  failure: XCircle,
  warning: AlertTriangle
};

const statusColors = {
  success: 'text-green-400',
  failure: 'text-red-400',
  warning: 'text-yellow-400'
};

export function AuditTrail() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('today');
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const filteredData = useMemo(() => {
    return mockAuditData.filter(entry => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          entry.user.toLowerCase().includes(query) ||
          entry.action.toLowerCase().includes(query) ||
          entry.details.toLowerCase().includes(query) ||
          entry.resource.toLowerCase().includes(query) ||
          entry.id.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && entry.category !== selectedCategory) {
        return false;
      }

      // Severity filter
      if (selectedSeverity !== 'all' && entry.severity !== selectedSeverity) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'all' && entry.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedSeverity, selectedStatus, mockAuditData]);

  const handleExport = async (format: 'csv' | 'json' | 'pdf') => {
    setIsExporting(true);
    toast.info(`Preparing ${format.toUpperCase()} export...`);
    
    // Simulate export
    setTimeout(() => {
      setIsExporting(false);
      toast.success(`Audit log exported as ${format.toUpperCase()} successfully`, {
        description: `${filteredData.length} entries exported`
      });
    }, 2000);
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  const stats = useMemo(() => {
    const total = filteredData.length;
    const criticalCount = filteredData.filter(e => e.severity === 'critical').length;
    const failedCount = filteredData.filter(e => e.status === 'failure').length;
    const securityEvents = filteredData.filter(e => e.category === 'security').length;

    return { total, criticalCount, failedCount, securityEvents };
  }, [filteredData]);

  return (
    <div className="min-h-screen" style={{ 
      background: 'linear-gradient(to bottom, var(--color-background-primary), var(--color-background-secondary))' 
    }}>
      <div className="p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-light mb-2" style={{ color: 'var(--color-primary)' }}>
              Audit Trail
            </h1>
            <p className="text-sm opacity-70">
              Comprehensive system activity log and compliance tracking
            </p>
          </div>
          <div className="flex items-center gap-3">
            <TassirButton
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              icon={<Filter className="w-4 h-4" />}
            >
              {showFilters ? 'Hide' : 'Show'} Filters
            </TassirButton>
            <div className="relative">
              <TassirButton
                variant="primary"
                onClick={() => handleExport('csv')}
                icon={<Download className="w-4 h-4" />}
                disabled={isExporting}
              >
                Export
              </TassirButton>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 opacity-50" style={{ color: 'var(--color-primary)' }} />
              <span className="text-2xl font-light">{stats.total}</span>
            </div>
            <p className="text-sm opacity-70">Total Events</p>
            <p className="text-xs opacity-50 mt-1">Last 24 hours</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-red-400 opacity-80" />
              <span className="text-2xl font-light text-red-400">{stats.criticalCount}</span>
            </div>
            <p className="text-sm opacity-70">Critical Events</p>
            <p className="text-xs opacity-50 mt-1">Requires attention</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="w-8 h-8 text-orange-400 opacity-80" />
              <span className="text-2xl font-light text-orange-400">{stats.failedCount}</span>
            </div>
            <p className="text-sm opacity-70">Failed Actions</p>
            <p className="text-xs opacity-50 mt-1">Security incidents</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Shield className="w-8 h-8 opacity-50" style={{ color: 'var(--color-accent)' }} />
              <span className="text-2xl font-light" style={{ color: 'var(--color-accent)' }}>
                {stats.securityEvents}
              </span>
            </div>
            <p className="text-sm opacity-70">Security Events</p>
            <p className="text-xs opacity-50 mt-1">Authentication & access</p>
          </GlassCard>
        </div>

        {/* Filters Section */}
        {showFilters && (
          <GlassCard className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <GlassSelect
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="authentication">Authentication</option>
                <option value="data">Data Operations</option>
                <option value="security">Security</option>
                <option value="system">System</option>
                <option value="user">User Management</option>
                <option value="configuration">Configuration</option>
              </GlassSelect>

              <GlassSelect
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                <option value="info">Info</option>
              </GlassSelect>

              <GlassSelect
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="success">Success</option>
                <option value="failure">Failure</option>
                <option value="warning">Warning</option>
              </GlassSelect>

              <GlassSelect
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="today">Today</option>
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last 90 Days</option>
                <option value="year">Last Year</option>
              </GlassSelect>

              <TassirButton
                variant="outline"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSeverity('all');
                  setSelectedStatus('all');
                  setSearchQuery('');
                  toast.success('Filters cleared');
                }}
                icon={<RefreshCw className="w-4 h-4" />}
              >
                Reset
              </TassirButton>
            </div>
          </GlassCard>
        )}

        {/* Search Bar */}
        <GlassCard className="p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-50" />
            <GlassInput
              placeholder="Search by user, action, resource, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <div className="mt-2 text-sm opacity-70">
            Showing {filteredData.length} of {mockAuditData.length} events
          </div>
        </GlassCard>

        {/* Audit Log Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Timestamp</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">User</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Action</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Category</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Severity</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Status</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">IP Address</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((entry, index) => {
                  const CategoryIcon = categoryIcons[entry.category];
                  const StatusIcon = statusIcons[entry.status];
                  
                  return (
                    <tr 
                      key={entry.id}
                      className="border-b hover:bg-white/5 transition-colors cursor-pointer"
                      style={{ borderColor: 'var(--color-border)' }}
                      onClick={() => setSelectedEntry(entry)}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 opacity-50" />
                          <span className="text-sm">{formatTimestamp(entry.timestamp)}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div>
                          <div className="text-sm font-medium">{entry.user}</div>
                          <div className="text-xs opacity-50">{entry.userId}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">{entry.action}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <CategoryIcon className="w-4 h-4 opacity-70" />
                          <span className="text-sm capitalize">{entry.category}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${severityColors[entry.severity]}`}>
                          {entry.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4">
                        <StatusIcon className={`w-5 h-5 ${statusColors[entry.status]}`} />
                      </td>
                      <td className="p-4">
                        <span className="text-sm font-mono opacity-70">{entry.ipAddress}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEntry(entry);
                            }}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredData.length === 0 && (
            <div className="p-12 text-center">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-medium mb-2 opacity-70">No audit entries found</h3>
              <p className="text-sm opacity-50">Try adjusting your filters or search query</p>
            </div>
          )}
        </GlassCard>

        {/* Detail Modal */}
        {selectedEntry && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEntry(null)}
          >
            <GlassCard 
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-light mb-2" style={{ color: 'var(--color-primary)' }}>
                      Audit Entry Details
                    </h2>
                    <p className="text-sm opacity-70">{selectedEntry.id}</p>
                  </div>
                  <button
                    onClick={() => setSelectedEntry(null)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Status and Severity */}
                <div className="flex items-center gap-4">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border ${severityColors[selectedEntry.severity]}`}>
                    {selectedEntry.severity.toUpperCase()} SEVERITY
                  </span>
                  <div className="flex items-center gap-2">
                    {React.createElement(statusIcons[selectedEntry.status], {
                      className: `w-5 h-5 ${statusColors[selectedEntry.status]}`
                    })}
                    <span className="capitalize">{selectedEntry.status}</span>
                  </div>
                </div>

                {/* Timeline Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm opacity-70 mb-1">Timestamp</p>
                    <p className="text-sm font-medium">{selectedEntry.timestamp.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-70 mb-1">Category</p>
                    <p className="text-sm font-medium capitalize">{selectedEntry.category}</p>
                  </div>
                </div>

                {/* User Info */}
                <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-sm opacity-70 mb-2">User Information</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs opacity-50 mb-1">Name</p>
                      <p className="text-sm font-medium">{selectedEntry.user}</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-50 mb-1">User ID</p>
                      <p className="text-sm font-mono">{selectedEntry.userId}</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-50 mb-1">IP Address</p>
                      <p className="text-sm font-mono">{selectedEntry.ipAddress}</p>
                    </div>
                  </div>
                </div>

                {/* Action Details */}
                <div>
                  <p className="text-sm opacity-70 mb-2">Action</p>
                  <p className="text-lg font-medium mb-2">{selectedEntry.action}</p>
                  <p className="text-sm opacity-70">{selectedEntry.details}</p>
                </div>

                {/* Resource */}
                <div>
                  <p className="text-sm opacity-70 mb-1">Affected Resource</p>
                  <p className="text-sm font-medium">{selectedEntry.resource}</p>
                </div>

                {/* Metadata */}
                {selectedEntry.metadata && Object.keys(selectedEntry.metadata).length > 0 && (
                  <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-sm opacity-70 mb-3">Additional Metadata</p>
                    <div className="space-y-2">
                      {Object.entries(selectedEntry.metadata).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-sm opacity-70 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-sm font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4">
                  <TassirButton
                    variant="primary"
                    onClick={() => {
                      toast.success('Audit entry exported');
                      setSelectedEntry(null);
                    }}
                    icon={<Download className="w-4 h-4" />}
                  >
                    Export Entry
                  </TassirButton>
                  <TassirButton
                    variant="outline"
                    onClick={() => {
                      toast.info('Investigation initiated for this entry');
                      setSelectedEntry(null);
                    }}
                    icon={<FileCheck className="w-4 h-4" />}
                  >
                    Flag for Review
                  </TassirButton>
                </div>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
