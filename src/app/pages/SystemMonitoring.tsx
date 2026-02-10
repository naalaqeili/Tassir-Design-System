import { useState, useEffect, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';
import { 
  Activity,
  Server,
  Cpu,
  HardDrive,
  Zap,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Database,
  Globe,
  Shield,
  Users,
  FileText,
  RefreshCw,
  Settings,
  Download,
  Bell,
  Eye,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

interface ServiceStatus {
  id: string;
  name: string;
  status: 'operational' | 'degraded' | 'down' | 'maintenance';
  uptime: number;
  responseTime: number;
  lastCheck: Date;
  endpoint: string;
}

interface SystemMetric {
  name: string;
  current: number;
  max: number;
  unit: string;
  status: 'healthy' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
}

interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: Date;
  service: string;
  acknowledged: boolean;
}

const mockServices: ServiceStatus[] = [
  {
    id: 'SVC-001',
    name: 'API Gateway',
    status: 'operational',
    uptime: 99.98,
    responseTime: 45,
    lastCheck: new Date(),
    endpoint: 'api.tassir.gov'
  },
  {
    id: 'SVC-002',
    name: 'Authentication Service',
    status: 'operational',
    uptime: 99.95,
    responseTime: 32,
    lastCheck: new Date(),
    endpoint: 'auth.tassir.gov'
  },
  {
    id: 'SVC-003',
    name: 'Database Cluster',
    status: 'operational',
    uptime: 99.99,
    responseTime: 12,
    lastCheck: new Date(),
    endpoint: 'db-cluster-01.internal'
  },
  {
    id: 'SVC-004',
    name: 'File Storage',
    status: 'degraded',
    uptime: 98.45,
    responseTime: 234,
    lastCheck: new Date(),
    endpoint: 'storage.tassir.gov'
  },
  {
    id: 'SVC-005',
    name: 'Analytics Engine',
    status: 'operational',
    uptime: 99.87,
    responseTime: 156,
    lastCheck: new Date(),
    endpoint: 'analytics.tassir.gov'
  },
  {
    id: 'SVC-006',
    name: 'Notification Service',
    status: 'maintenance',
    uptime: 100.0,
    responseTime: 0,
    lastCheck: new Date(),
    endpoint: 'notify.tassir.gov'
  }
];

const mockAlerts: Alert[] = [
  {
    id: 'ALR-001',
    severity: 'warning',
    message: 'File Storage response time exceeds 200ms threshold',
    timestamp: new Date('2026-02-04T14:15:00Z'),
    service: 'File Storage',
    acknowledged: false
  },
  {
    id: 'ALR-002',
    severity: 'info',
    message: 'Notification Service scheduled maintenance in progress',
    timestamp: new Date('2026-02-04T14:00:00Z'),
    service: 'Notification Service',
    acknowledged: true
  },
  {
    id: 'ALR-003',
    severity: 'critical',
    message: 'Database replication lag detected - 45 seconds behind',
    timestamp: new Date('2026-02-04T13:45:00Z'),
    service: 'Database Cluster',
    acknowledged: true
  }
];

const statusColors = {
  operational: 'bg-green-500/20 text-green-400 border-green-500/30',
  degraded: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  down: 'bg-red-500/20 text-red-400 border-red-500/30',
  maintenance: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
};

const statusIcons = {
  operational: CheckCircle2,
  degraded: AlertTriangle,
  down: XCircle,
  maintenance: Settings
};

const severityColors = {
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  info: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
};

export function SystemMonitoring() {
  const [services, setServices] = useState<ServiceStatus[]>(mockServices);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  // System metrics with simulated live data
  const [metrics, setMetrics] = useState<SystemMetric[]>([
    {
      name: 'CPU Usage',
      current: 45,
      max: 100,
      unit: '%',
      status: 'healthy',
      trend: 'stable'
    },
    {
      name: 'Memory',
      current: 12.4,
      max: 32,
      unit: 'GB',
      status: 'healthy',
      trend: 'up'
    },
    {
      name: 'Disk I/O',
      current: 234,
      max: 500,
      unit: 'MB/s',
      status: 'healthy',
      trend: 'down'
    },
    {
      name: 'Network',
      current: 567,
      max: 1000,
      unit: 'Mbps',
      status: 'warning',
      trend: 'up'
    },
    {
      name: 'Active Connections',
      current: 1247,
      max: 5000,
      unit: '',
      status: 'healthy',
      trend: 'stable'
    },
    {
      name: 'Request Rate',
      current: 3421,
      max: 10000,
      unit: '/min',
      status: 'healthy',
      trend: 'up'
    }
  ]);

  // Auto-refresh simulation
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      simulateMetricUpdates();
      setLastRefresh(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const simulateMetricUpdates = () => {
    setMetrics(prev => prev.map(metric => {
      const variance = (Math.random() - 0.5) * 10;
      let newValue = metric.current + variance;
      
      // Keep within bounds
      newValue = Math.max(0, Math.min(newValue, metric.max * 0.95));
      
      // Determine trend
      let trend: 'up' | 'down' | 'stable' = 'stable';
      if (newValue > metric.current + 2) trend = 'up';
      if (newValue < metric.current - 2) trend = 'down';
      
      // Determine status
      const percentage = (newValue / metric.max) * 100;
      let status: 'healthy' | 'warning' | 'critical' = 'healthy';
      if (percentage > 80) status = 'critical';
      else if (percentage > 60) status = 'warning';
      
      return { ...metric, current: newValue, trend, status };
    }));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    toast.info('Refreshing system status...');
    
    setTimeout(() => {
      simulateMetricUpdates();
      setLastRefresh(new Date());
      setRefreshing(false);
      toast.success('System status updated');
    }, 1500);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
    toast.success('Alert acknowledged');
  };

  const overallHealth = useMemo(() => {
    const operationalCount = services.filter(s => s.status === 'operational').length;
    const percentage = (operationalCount / services.length) * 100;
    
    if (percentage === 100) return { status: 'healthy', label: 'All Systems Operational' };
    if (percentage >= 80) return { status: 'warning', label: 'Minor Issues Detected' };
    return { status: 'critical', label: 'Critical Issues' };
  }, [services]);

  const getMetricColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const formatTimeSince = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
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
              System Monitoring
            </h1>
            <p className="text-sm opacity-70">
              Real-time infrastructure health and performance metrics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border" 
              style={{ borderColor: 'var(--color-border)' }}>
              <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
              <span className="text-sm">{autoRefresh ? 'Auto-refresh' : 'Manual'}</span>
            </div>
            <TassirButton
              variant="outline"
              onClick={() => setAutoRefresh(!autoRefresh)}
              icon={autoRefresh ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            >
              {autoRefresh ? 'Disable' : 'Enable'}
            </TassirButton>
            <TassirButton
              variant="primary"
              onClick={handleRefresh}
              disabled={refreshing}
              icon={<RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />}
            >
              Refresh
            </TassirButton>
          </div>
        </div>

        {/* Overall Health Banner */}
        <GlassCard className={`p-6 border-2 ${
          overallHealth.status === 'healthy' ? 'border-green-500/50 bg-green-500/5' :
          overallHealth.status === 'warning' ? 'border-yellow-500/50 bg-yellow-500/5' :
          'border-red-500/50 bg-red-500/5'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {overallHealth.status === 'healthy' ? (
                <CheckCircle2 className="w-12 h-12 text-green-400" />
              ) : overallHealth.status === 'warning' ? (
                <AlertTriangle className="w-12 h-12 text-yellow-400" />
              ) : (
                <XCircle className="w-12 h-12 text-red-400" />
              )}
              <div>
                <h2 className="text-2xl font-light mb-1">{overallHealth.label}</h2>
                <p className="text-sm opacity-70">
                  Last updated: {formatTimeSince(lastRefresh)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-light mb-1">
                {services.filter(s => s.status === 'operational').length}/{services.length}
              </p>
              <p className="text-sm opacity-70">Services Online</p>
            </div>
          </div>
        </GlassCard>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((metric) => {
            const percentage = (metric.current / metric.max) * 100;
            
            return (
              <GlassCard key={metric.name} className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{metric.name}</span>
                    {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-red-400" />}
                    {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-green-400" />}
                  </div>
                  <span className={`text-2xl font-light ${getMetricColor(metric.status)}`}>
                    {metric.current.toFixed(metric.name === 'Memory' ? 1 : 0)}{metric.unit}
                  </span>
                </div>
                
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      metric.status === 'healthy' ? 'bg-green-400' :
                      metric.status === 'warning' ? 'bg-yellow-400' :
                      'bg-red-400'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                
                <div className="mt-2 flex items-center justify-between text-xs opacity-50">
                  <span>0{metric.unit}</span>
                  <span>{metric.max}{metric.unit}</span>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Services Status */}
        <GlassCard>
          <div className="p-6 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-light mb-1">Service Status</h2>
                <p className="text-sm opacity-70">Monitor all critical services and endpoints</p>
              </div>
              <Server className="w-8 h-8 opacity-30" />
            </div>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {services.map((service) => {
              const StatusIcon = statusIcons[service.status];
              
              return (
                <div key={service.id} className="p-6 hover:bg-white/5 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <StatusIcon className={`w-6 h-6 ${
                        service.status === 'operational' ? 'text-green-400' :
                        service.status === 'degraded' ? 'text-yellow-400' :
                        service.status === 'down' ? 'text-red-400' :
                        'text-blue-400'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-medium">{service.name}</h3>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border capitalize ${statusColors[service.status]}`}>
                            {service.status}
                          </span>
                        </div>
                        <p className="text-sm opacity-50 font-mono">{service.endpoint}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-sm opacity-70 mb-1">Uptime</p>
                        <p className="text-lg font-light">{service.uptime.toFixed(2)}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm opacity-70 mb-1">Response</p>
                        <p className={`text-lg font-light ${
                          service.responseTime < 100 ? 'text-green-400' :
                          service.responseTime < 200 ? 'text-yellow-400' :
                          'text-red-400'
                        }`}>
                          {service.responseTime}ms
                        </p>
                      </div>
                      <TassirButton
                        variant="outline"
                        onClick={() => toast.info(`Viewing details for ${service.name}`)}
                        icon={<Eye className="w-4 h-4" />}
                      >
                        Details
                      </TassirButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Active Alerts */}
        <GlassCard>
          <div className="p-6 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-light mb-1">Active Alerts</h2>
                <p className="text-sm opacity-70">
                  {alerts.filter(a => !a.acknowledged).length} unacknowledged alerts
                </p>
              </div>
              <Bell className="w-8 h-8 opacity-30" />
            </div>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {alerts.length === 0 ? (
              <div className="p-12 text-center">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-400 opacity-50" />
                <h3 className="text-lg font-medium mb-2 opacity-70">No Active Alerts</h3>
                <p className="text-sm opacity-50">All systems are running smoothly</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`p-6 ${alert.acknowledged ? 'opacity-50' : ''} hover:bg-white/5 transition-colors`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`p-2 rounded-lg border ${severityColors[alert.severity]}`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border uppercase ${severityColors[alert.severity]}`}>
                            {alert.severity}
                          </span>
                          <span className="text-sm opacity-70">{alert.service}</span>
                          <span className="text-sm opacity-50">{formatTimeSince(alert.timestamp)}</span>
                        </div>
                        <p className="text-sm mb-2">{alert.message}</p>
                        {alert.acknowledged && (
                          <span className="text-xs opacity-50 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Acknowledged
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {!alert.acknowledged && (
                      <TassirButton
                        variant="outline"
                        onClick={() => handleAcknowledgeAlert(alert.id)}
                        icon={<CheckCircle2 className="w-4 h-4" />}
                      >
                        Acknowledge
                      </TassirButton>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <GlassCard className="p-6 hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => toast.info('Opening system logs')}>
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-6 h-6 opacity-70" />
              <h3 className="font-medium">View Logs</h3>
            </div>
            <p className="text-sm opacity-70">Access detailed system logs and events</p>
          </GlassCard>

          <GlassCard className="p-6 hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => toast.info('Generating health report')}>
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 className="w-6 h-6 opacity-70" />
              <h3 className="font-medium">Generate Report</h3>
            </div>
            <p className="text-sm opacity-70">Create comprehensive health report</p>
          </GlassCard>

          <GlassCard className="p-6 hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => toast.info('Opening system configuration')}>
            <div className="flex items-center gap-3 mb-3">
              <Settings className="w-6 h-6 opacity-70" />
              <h3 className="font-medium">Configure Alerts</h3>
            </div>
            <p className="text-sm opacity-70">Manage monitoring thresholds and notifications</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
