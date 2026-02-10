import { useState, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';
import { GlassInput, GlassSelect } from '../components/GlassInput';
import { Modal } from '../components/Modal';
import { RoleBadge } from '../components/RoleBadge';
import { 
  Users, 
  Search, 
  Plus,
  Edit2,
  Trash2,
  Shield,
  Lock,
  Unlock,
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  User,
  UserPlus,
  UserMinus,
  UserCheck,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Key,
  Eye,
  EyeOff,
  Settings,
  Activity,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'analyst' | 'operator' | 'viewer';
  department: string;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  lastLogin: Date;
  createdAt: Date;
  permissions: string[];
  mfaEnabled: boolean;
  loginCount: number;
  avatar?: string;
}

const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@tassir.gov',
    phone: '+1 (555) 123-4567',
    role: 'admin',
    department: 'IT Administration',
    status: 'active',
    lastLogin: new Date('2026-02-04T14:32:00Z'),
    createdAt: new Date('2024-01-15'),
    permissions: ['all'],
    mfaEnabled: true,
    loginCount: 1245
  },
  {
    id: 'USR-002',
    name: 'Michael Chen',
    email: 'michael.chen@tassir.gov',
    phone: '+1 (555) 234-5678',
    role: 'manager',
    department: 'Operations',
    status: 'active',
    lastLogin: new Date('2026-02-04T13:45:00Z'),
    createdAt: new Date('2024-03-22'),
    permissions: ['read', 'write', 'export'],
    mfaEnabled: true,
    loginCount: 892
  },
  {
    id: 'USR-003',
    name: 'Jennifer Martinez',
    email: 'jennifer.martinez@tassir.gov',
    phone: '+1 (555) 345-6789',
    role: 'analyst',
    department: 'Analytics',
    status: 'active',
    lastLogin: new Date('2026-02-04T12:15:00Z'),
    createdAt: new Date('2024-05-10'),
    permissions: ['read', 'write'],
    mfaEnabled: false,
    loginCount: 634
  },
  {
    id: 'USR-004',
    name: 'Robert Thompson',
    email: 'robert.thompson@tassir.gov',
    phone: '+1 (555) 456-7890',
    role: 'manager',
    department: 'Security',
    status: 'active',
    lastLogin: new Date('2026-02-04T11:30:00Z'),
    createdAt: new Date('2024-02-18'),
    permissions: ['read', 'write', 'security'],
    mfaEnabled: true,
    loginCount: 1034
  },
  {
    id: 'USR-005',
    name: 'Emily Davis',
    email: 'emily.davis@tassir.gov',
    phone: '+1 (555) 567-8901',
    role: 'analyst',
    department: 'Research',
    status: 'active',
    lastLogin: new Date('2026-02-04T10:45:00Z'),
    createdAt: new Date('2024-06-05'),
    permissions: ['read', 'write'],
    mfaEnabled: true,
    loginCount: 456
  },
  {
    id: 'USR-006',
    name: 'David Lee',
    email: 'david.lee@tassir.gov',
    phone: '+1 (555) 678-9012',
    role: 'operator',
    department: 'Support',
    status: 'inactive',
    lastLogin: new Date('2026-01-28T16:20:00Z'),
    createdAt: new Date('2024-04-12'),
    permissions: ['read'],
    mfaEnabled: false,
    loginCount: 287
  },
  {
    id: 'USR-007',
    name: 'Amanda Wilson',
    email: 'amanda.wilson@tassir.gov',
    phone: '+1 (555) 789-0123',
    role: 'analyst',
    department: 'Analytics',
    status: 'active',
    lastLogin: new Date('2026-02-04T09:30:00Z'),
    createdAt: new Date('2024-07-20'),
    permissions: ['read', 'write'],
    mfaEnabled: true,
    loginCount: 523
  },
  {
    id: 'USR-008',
    name: 'Thomas Anderson',
    email: 'thomas.anderson@tassir.gov',
    phone: '+1 (555) 890-1234',
    role: 'viewer',
    department: 'Executive',
    status: 'active',
    lastLogin: new Date('2026-02-03T17:00:00Z'),
    createdAt: new Date('2024-08-15'),
    permissions: ['read'],
    mfaEnabled: true,
    loginCount: 198
  },
  {
    id: 'USR-009',
    name: 'Linda Garcia',
    email: 'linda.garcia@tassir.gov',
    phone: '+1 (555) 901-2345',
    role: 'operator',
    department: 'Operations',
    status: 'suspended',
    lastLogin: new Date('2026-01-15T14:30:00Z'),
    createdAt: new Date('2024-03-08'),
    permissions: ['read'],
    mfaEnabled: false,
    loginCount: 345
  },
  {
    id: 'USR-010',
    name: 'Maria Rodriguez',
    email: 'maria.rodriguez@tassir.gov',
    phone: '+1 (555) 012-3456',
    role: 'manager',
    department: 'Compliance',
    status: 'active',
    lastLogin: new Date('2026-02-04T08:15:00Z'),
    createdAt: new Date('2024-09-01'),
    permissions: ['read', 'write', 'compliance'],
    mfaEnabled: true,
    loginCount: 412
  },
  {
    id: 'USR-011',
    name: 'James Wilson',
    email: 'james.wilson@tassir.gov',
    phone: '+1 (555) 123-7890',
    role: 'analyst',
    department: 'Research',
    status: 'pending',
    lastLogin: new Date('2026-02-01T10:00:00Z'),
    createdAt: new Date('2026-01-28'),
    permissions: [],
    mfaEnabled: false,
    loginCount: 3
  }
];

const roleColors = {
  admin: 'bg-red-500/20 text-red-400 border-red-500/30',
  manager: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  analyst: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  operator: 'bg-green-500/20 text-green-400 border-green-500/30',
  viewer: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
};

const statusColors = {
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  suspended: 'bg-red-500/20 text-red-400 border-red-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
};

const statusIcons = {
  active: CheckCircle2,
  inactive: XCircle,
  suspended: Lock,
  pending: Clock
};

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const departments = useMemo(() => {
    return Array.from(new Set(mockUsers.map(u => u.department))).sort();
  }, []);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter(user => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.id.toLowerCase().includes(query) ||
          user.department.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Role filter
      if (selectedRole !== 'all' && user.role !== selectedRole) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'all' && user.status !== selectedStatus) {
        return false;
      }

      // Department filter
      if (selectedDepartment !== 'all' && user.department !== selectedDepartment) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedRole, selectedStatus, selectedDepartment]);

  const stats = useMemo(() => {
    const total = mockUsers.length;
    const active = mockUsers.filter(u => u.status === 'active').length;
    const admins = mockUsers.filter(u => u.role === 'admin').length;
    const mfaEnabled = mockUsers.filter(u => u.mfaEnabled).length;
    const pending = mockUsers.filter(u => u.status === 'pending').length;

    return { total, active, admins, mfaEnabled, pending };
  }, []);

  const handleDeleteUser = (user: User) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      toast.success(`User ${userToDelete.name} has been removed`, {
        description: 'User account deactivated and archived'
      });
      setShowDeleteModal(false);
      setUserToDelete(null);
    }
  };

  const handleSuspendUser = (user: User) => {
    toast.warning(`User ${user.name} has been suspended`, {
      description: 'Access temporarily revoked'
    });
  };

  const handleActivateUser = (user: User) => {
    toast.success(`User ${user.name} has been activated`, {
      description: 'Full access restored'
    });
  };

  const handleResetPassword = (user: User) => {
    toast.info(`Password reset email sent to ${user.email}`, {
      description: 'User will receive instructions shortly'
    });
  };

  const formatLastLogin = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen" style={{ 
      background: 'linear-gradient(to bottom, var(--color-background-primary), var(--color-background-secondary))' 
    }}>
      <div className="p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-light mb-2" style={{ color: 'var(--color-primary)' }}>
              User Management
            </h1>
            <p className="text-sm opacity-70">
              Manage users, roles, permissions, and access control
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
            <TassirButton
              variant="primary"
              onClick={() => setShowAddModal(true)}
              icon={<Plus className="w-4 h-4" />}
            >
              Add User
            </TassirButton>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 opacity-50" style={{ color: 'var(--color-primary)' }} />
              <span className="text-2xl font-light">{stats.total}</span>
            </div>
            <p className="text-sm opacity-70">Total Users</p>
            <p className="text-xs opacity-50 mt-1">All accounts</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-8 h-8 text-green-400 opacity-80" />
              <span className="text-2xl font-light text-green-400">{stats.active}</span>
            </div>
            <p className="text-sm opacity-70">Active Users</p>
            <p className="text-xs opacity-50 mt-1">Currently enabled</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Shield className="w-8 h-8 text-red-400 opacity-80" />
              <span className="text-2xl font-light text-red-400">{stats.admins}</span>
            </div>
            <p className="text-sm opacity-70">Administrators</p>
            <p className="text-xs opacity-50 mt-1">Full access</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Key className="w-8 h-8 opacity-50" style={{ color: 'var(--color-accent)' }} />
              <span className="text-2xl font-light" style={{ color: 'var(--color-accent)' }}>
                {stats.mfaEnabled}
              </span>
            </div>
            <p className="text-sm opacity-70">MFA Enabled</p>
            <p className="text-xs opacity-50 mt-1">Two-factor auth</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-yellow-400 opacity-80" />
              <span className="text-2xl font-light text-yellow-400">{stats.pending}</span>
            </div>
            <p className="text-sm opacity-70">Pending</p>
            <p className="text-xs opacity-50 mt-1">Awaiting approval</p>
          </GlassCard>
        </div>

        {/* Filters Section */}
        {showFilters && (
          <GlassCard className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <GlassSelect
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="analyst">Analyst</option>
                <option value="operator">Operator</option>
                <option value="viewer">Viewer</option>
              </GlassSelect>

              <GlassSelect
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </GlassSelect>

              <GlassSelect
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </GlassSelect>

              <TassirButton
                variant="outline"
                onClick={() => {
                  setSelectedRole('all');
                  setSelectedStatus('all');
                  setSelectedDepartment('all');
                  setSearchQuery('');
                  toast.success('Filters cleared');
                }}
                icon={<RefreshCw className="w-4 h-4" />}
              >
                Reset Filters
              </TassirButton>
            </div>
          </GlassCard>
        )}

        {/* Search Bar */}
        <GlassCard className="p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-50" />
            <GlassInput
              placeholder="Search by name, email, ID, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <div className="mt-2 text-sm opacity-70">
            Showing {filteredUsers.length} of {mockUsers.length} users
          </div>
        </GlassCard>

        {/* Users Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <th className="text-left p-4 text-sm font-medium opacity-70">User</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Role</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Department</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Status</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Last Login</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">MFA</th>
                  <th className="text-left p-4 text-sm font-medium opacity-70">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => {
                  const StatusIcon = statusIcons[user.status];
                  
                  return (
                    <tr 
                      key={user.id}
                      className="border-b hover:bg-white/5 transition-colors"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
                            style={{ 
                              background: 'var(--color-primary)',
                              color: 'var(--color-background-primary)'
                            }}
                          >
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{user.name}</div>
                            <div className="text-xs opacity-50">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border capitalize ${roleColors[user.role]}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{user.department}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border capitalize ${statusColors[user.status]}`}>
                            {user.status}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-sm opacity-70">{formatLastLogin(user.lastLogin)}</span>
                      </td>
                      <td className="p-4">
                        {user.mfaEnabled ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-gray-500" />
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toast.info(`Editing ${user.name}`)}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                            title="Edit User"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {user.status === 'active' ? (
                            <button
                              onClick={() => handleSuspendUser(user)}
                              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                              title="Suspend User"
                            >
                              <Lock className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleActivateUser(user)}
                              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                              title="Activate User"
                            >
                              <Unlock className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteUser(user)}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-red-400"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="p-12 text-center">
              <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <h3 className="text-lg font-medium mb-2 opacity-70">No users found</h3>
              <p className="text-sm opacity-50">Try adjusting your filters or search query</p>
            </div>
          )}
        </GlassCard>

        {/* User Detail Modal */}
        {selectedUser && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedUser(null)}
          >
            <GlassCard 
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-medium"
                      style={{ 
                        background: 'var(--color-primary)',
                        color: 'var(--color-background-primary)'
                      }}
                    >
                      {selectedUser.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h2 className="text-2xl font-light mb-1" style={{ color: 'var(--color-primary)' }}>
                        {selectedUser.name}
                      </h2>
                      <p className="text-sm opacity-70">{selectedUser.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedUser(null)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Status Badges */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border capitalize ${roleColors[selectedUser.role]}`}>
                    {selectedUser.role}
                  </span>
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border capitalize ${statusColors[selectedUser.status]}`}>
                    {selectedUser.status}
                  </span>
                  {selectedUser.mfaEnabled && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border bg-green-500/20 text-green-400 border-green-500/30">
                      <Key className="w-4 h-4 mr-2" />
                      MFA Enabled
                    </span>
                  )}
                </div>

                {/* Contact Information */}
                <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-sm opacity-70 mb-3">Contact Information</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 opacity-50" />
                      <span className="text-sm">{selectedUser.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 opacity-50" />
                      <span className="text-sm">{selectedUser.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Activity Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-xs opacity-50 mb-1">Department</p>
                    <p className="text-sm font-medium">{selectedUser.department}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-xs opacity-50 mb-1">Total Logins</p>
                    <p className="text-sm font-medium">{selectedUser.loginCount.toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-xs opacity-50 mb-1">Last Login</p>
                    <p className="text-sm font-medium">{formatLastLogin(selectedUser.lastLogin)}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="text-xs opacity-50 mb-1">Member Since</p>
                    <p className="text-sm font-medium">{selectedUser.createdAt.toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Permissions */}
                <div className="p-4 rounded-lg bg-white/5 border" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-sm opacity-70 mb-3">Permissions</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedUser.permissions.length > 0 ? (
                      selectedUser.permissions.map(perm => (
                        <span 
                          key={perm}
                          className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 capitalize"
                        >
                          {perm}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm opacity-50">No permissions assigned</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 flex-wrap">
                  <TassirButton
                    variant="primary"
                    onClick={() => {
                      toast.info(`Editing ${selectedUser.name}`);
                      setSelectedUser(null);
                    }}
                    icon={<Edit2 className="w-4 h-4" />}
                  >
                    Edit User
                  </TassirButton>
                  <TassirButton
                    variant="outline"
                    onClick={() => handleResetPassword(selectedUser)}
                    icon={<Key className="w-4 h-4" />}
                  >
                    Reset Password
                  </TassirButton>
                  <TassirButton
                    variant="outline"
                    onClick={() => {
                      toast.info('Viewing activity log');
                      setSelectedUser(null);
                    }}
                    icon={<Activity className="w-4 h-4" />}
                  >
                    View Activity
                  </TassirButton>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && userToDelete && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDeleteModal(false)}
          >
            <GlassCard 
              className="w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Delete User</h3>
                    <p className="text-sm opacity-70">This action cannot be undone</p>
                  </div>
                </div>
                
                <p className="text-sm opacity-70 mb-6">
                  Are you sure you want to delete <span className="font-medium">{userToDelete.name}</span>? 
                  All associated data will be archived and the user will no longer have access to the system.
                </p>

                <div className="flex items-center gap-3">
                  <TassirButton
                    variant="outline"
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </TassirButton>
                  <TassirButton
                    variant="primary"
                    onClick={confirmDelete}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 border-red-500/30"
                  >
                    Delete User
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
