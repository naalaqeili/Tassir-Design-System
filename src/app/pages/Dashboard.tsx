import { GlassCard } from "../components/GlassCard";
import { StatCard } from "../components/StatCard";
import { TassirButton } from "../components/TassirButton";
import { RoleBadge } from "../components/RoleBadge";
import { useState } from "react";
import { 
  Activity, 
  Users, 
  FileCheck, 
  AlertTriangle,
  Brain,
  Download,
  Filter,
  RefreshCw,
  Info,
  Package,
  ChevronRight,
  LayoutDashboard,
  FileText,
  Layers,
  MousePointer
} from "lucide-react";
import { Link } from "react-router";
import { 
  LineChart, 
  Line, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

const activityData = [
  { month: 'Jan', transactions: 4200, workflows: 2800 },
  { month: 'Feb', transactions: 5100, workflows: 3200 },
  { month: 'Mar', transactions: 4800, workflows: 3600 },
  { month: 'Apr', transactions: 6200, workflows: 4100 },
  { month: 'May', transactions: 7300, workflows: 4800 },
  { month: 'Jun', transactions: 6900, workflows: 5200 },
];

const recentActivity = [
  { id: 1, action: 'Workflow #4821 completed', user: 'System', time: '2 min ago', status: 'success' },
  { id: 2, action: 'Form submission received', user: 'J. Anderson', time: '8 min ago', status: 'info' },
  { id: 3, action: 'Configuration updated', user: 'Admin', time: '15 min ago', status: 'warning' },
  { id: 4, action: 'Report generated', user: 'System', time: '23 min ago', status: 'success' },
  { id: 5, action: 'User access granted', user: 'M. Chen', time: '41 min ago', status: 'info' },
];

export function Dashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [statsData, setStatsData] = useState({
    activeSessions: { value: 1247, change: 8.2 },
    totalUsers: { value: 3892, change: 12.5 },
    completedTasks: { value: 8421, change: -2.4 },
    pendingAlerts: { value: 23, change: 5.1 }
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setStatsData({
        activeSessions: { value: Math.floor(Math.random() * 500 + 1000), change: Math.random() * 20 - 5 },
        totalUsers: { value: Math.floor(Math.random() * 500 + 3500), change: Math.random() * 20 - 5 },
        completedTasks: { value: Math.floor(Math.random() * 1000 + 8000), change: Math.random() * 20 - 5 },
        pendingAlerts: { value: Math.floor(Math.random() * 30 + 10), change: Math.random() * 20 - 5 }
      });
      setIsRefreshing(false);
    }, 1000);
  };

  const handleExport = () => {
    alert('Exporting dashboard data...');
  };

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-tassir-primary">Operational Dashboard</h1>
            <RoleBadge role="operations" />
          </div>
          <p className="text-sm text-tassir-secondary">
            Real-time system overview and key performance indicators
          </p>
        </div>
        <div className="flex items-center gap-3">
          <TassirButton 
            variant="ghost" 
            size="sm"
            onClick={() => {
              const filters = ['all', 'today', 'week', 'month'];
              const currentIndex = filters.indexOf(selectedFilter);
              const nextFilter = filters[(currentIndex + 1) % filters.length];
              handleFilterChange(nextFilter);
            }}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filter ({selectedFilter})
          </TassirButton>
          <TassirButton 
            variant="secondary" 
            size="sm"
            onClick={handleExport}
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </TassirButton>
          <TassirButton 
            variant="primary" 
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </TassirButton>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Sessions"
          value={statsData.activeSessions.value.toLocaleString()}
          change={statsData.activeSessions.change}
          icon={<Activity className="w-5 h-5" />}
        />
        <StatCard
          title="Total Users"
          value={statsData.totalUsers.value.toLocaleString()}
          change={statsData.totalUsers.change}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="Completed Tasks"
          value={statsData.completedTasks.value.toLocaleString()}
          change={statsData.completedTasks.change}
          icon={<FileCheck className="w-5 h-5" />}
        />
        <StatCard
          title="AI Insights"
          value="24"
          icon={<Brain className="w-5 h-5" />}
          intelligence={true}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="mb-4">
            <h3 className="text-tassir-primary">System Activity</h3>
            <p className="text-sm mt-1 text-tassir-muted">
              Monthly transaction and workflow trends
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
              />
              <YAxis 
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'white',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                  boxShadow: 'var(--tassir-glass-shadow)',
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="transactions" 
                stroke="var(--tassir-navy)" 
                strokeWidth={2}
                dot={{ fill: 'var(--tassir-navy)' }}
              />
              <Line 
                type="monotone" 
                dataKey="workflows" 
                stroke="var(--tassir-orange)" 
                strokeWidth={2}
                dot={{ fill: 'var(--tassir-orange)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="mb-4">
            <h3 className="text-tassir-primary">Performance Metrics</h3>
            <p className="text-sm mt-1 text-tassir-muted">
              Comparative analysis by month
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
              />
              <YAxis 
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'white',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                  boxShadow: 'var(--tassir-glass-shadow)',
                }}
              />
              <Legend />
              <Bar dataKey="transactions" fill="var(--tassir-navy)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="workflows" fill="var(--tassir-purple)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Recent Activity */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-tassir-primary">Recent Activity</h3>
            <p className="text-sm mt-1 text-tassir-muted">
              Latest system events and user actions
            </p>
          </div>
          <TassirButton variant="ghost" size="sm">
            View All
          </TassirButton>
        </div>
        
        <div className="space-y-3">
          {recentActivity.map((item) => (
            <div 
              key={item.id}
              className="flex items-center justify-between p-4 rounded-lg border glass-card"
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ 
                    background: item.status === 'success' ? 'var(--tassir-success)' :
                               item.status === 'warning' ? 'var(--tassir-orange)' :
                               'var(--tassir-info)'
                  }}
                />
                <div>
                  <div className="text-sm font-medium text-tassir-primary">
                    {item.action}
                  </div>
                  <div className="text-xs mt-0.5 text-tassir-muted">
                    By {item.user}
                  </div>
                </div>
              </div>
              <div className="text-xs text-tassir-muted">
                {item.time}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* System Alerts */}
      <GlassCard>
        <div className="flex items-start gap-4">
          <div 
            className="p-3 rounded-lg"
            style={{ background: 'rgba(255, 131, 41, 0.1)' }}
          >
            <AlertTriangle className="w-6 h-6" style={{ color: 'var(--tassir-orange)' }} />
          </div>
          <div className="flex-1">
            <h4 style={{ color: 'var(--tassir-navy)' }}>System Maintenance Scheduled</h4>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
              Scheduled maintenance window: February 8, 2026, 02:00 - 04:00 UTC. All services will be temporarily unavailable during this period.
            </p>
            <div className="flex gap-2 mt-3">
              <TassirButton variant="accent" size="sm">
                View Details
              </TassirButton>
              <TassirButton variant="ghost" size="sm">
                Dismiss
              </TassirButton>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Navigation System Card */}
      <Link to="/navigation-system" className="block group">
        <GlassCard className="hover:shadow-lg transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div 
                className="p-3 rounded-lg"
                style={{ background: 'rgba(15, 29, 74, 0.08)' }}
              >
                <LayoutDashboard className="w-6 h-6" style={{ color: 'var(--tassir-navy)' }} />
              </div>
              <div className="flex-1">
                <h4 style={{ color: 'var(--tassir-navy)' }}>Navigation & Structure System</h4>
                <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Comprehensive navigation components including headers, tabs, breadcrumbs, wizards, cards, panels, and drawers. 260+ enterprise-grade structural components.
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    30 Global Nav
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    50 Page Nav
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    180 Containers
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight 
              className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
              style={{ color: 'var(--tassir-navy)' }}
            />
          </div>
        </GlassCard>
      </Link>

      {/* Content & Actions Card */}
      <Link to="/content-actions" className="block group">
        <GlassCard className="hover:shadow-lg transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div 
                className="p-3 rounded-lg"
                style={{ background: 'rgba(15, 29, 74, 0.08)' }}
              >
                <FileText className="w-6 h-6" style={{ color: 'var(--tassir-navy)' }} />
              </div>
              <div className="flex-1">
                <h4 style={{ color: 'var(--tassir-navy)' }}>Content & Actions System</h4>
                <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Complete typography system, lists, rich content elements, and 120+ action buttons. Headings, text styles, labels, buttons, menus, and bulk actions.
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    40 Typography
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    40 Lists
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                    120 Actions
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight 
              className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
              style={{ color: 'var(--tassir-navy)' }}
            />
          </div>
        </GlassCard>
      </Link>

      {/* Unified Component Library Card */}
      <Link to="/components" className="block group">
        <GlassCard className="hover:shadow-lg transition-all border-2" style={{ borderColor: 'var(--tassir-navy)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div 
                className="p-3 rounded-lg"
                style={{ background: 'var(--tassir-navy)' }}
              >
                <Layers className="w-6 h-6" style={{ color: 'white' }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 style={{ color: 'var(--tassir-navy)' }}>Complete Component Library</h4>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'var(--tassir-orange)', color: 'white', fontWeight: 600 }}>
                    NEW
                  </span>
                </div>
                <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Unified access to all 460+ enterprise components in one place. Navigation, typography, buttons, containers, and more with easy-to-browse sidebar navigation.
                </p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    80 Navigation
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    40 Typography
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    120 Buttons
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    40 Lists
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    180 Containers
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight 
              className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
              style={{ color: 'var(--tassir-navy)' }}
            />
          </div>
        </GlassCard>
      </Link>

      {/* Interactive Showcase Card */}
      <Link to="/interactive-showcase" className="block group">
        <GlassCard className="hover:shadow-lg transition-all border-2" style={{ borderColor: 'var(--tassir-purple)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div 
                className="p-3 rounded-lg"
                style={{ background: 'var(--tassir-purple)' }}
              >
                <MousePointer className="w-6 h-6" style={{ color: 'white' }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 style={{ color: 'var(--tassir-navy)' }}>Interactive Component Showcase</h4>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'var(--tassir-purple)', color: 'white', fontWeight: 600 }}>
                    LIVE
                  </span>
                </div>
                <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Experience all 740+ fully interactive components with real-time state management. Forms, buttons, toggles, modals, and more with live feedback.
                </p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(66, 0, 166, 0.1)', color: 'var(--tassir-purple)', fontWeight: 500 }}>
                    ✓ Real-time Updates
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(66, 0, 166, 0.1)', color: 'var(--tassir-purple)', fontWeight: 500 }}>
                    ✓ State Management
                  </span>
                  <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(66, 0, 166, 0.1)', color: 'var(--tassir-purple)', fontWeight: 500 }}>
                    ✓ Live Feedback
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight 
              className="w-6 h-6 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
              style={{ color: 'var(--tassir-purple)' }}
            />
          </div>
        </GlassCard>
      </Link>
    </div>
  );
}