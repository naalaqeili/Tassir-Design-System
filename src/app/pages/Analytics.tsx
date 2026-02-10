import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { RoleBadge } from "../components/RoleBadge";
import { useState } from "react";
import { Brain, Sparkles, TrendingUp, AlertCircle, Download, Calendar, RefreshCw, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { 
  AreaChart, 
  Area, 
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

const performanceData = [
  { time: '00:00', efficiency: 82, utilization: 65 },
  { time: '04:00', efficiency: 76, utilization: 58 },
  { time: '08:00', efficiency: 88, utilization: 82 },
  { time: '12:00', efficiency: 92, utilization: 91 },
  { time: '16:00', efficiency: 85, utilization: 88 },
  { time: '20:00', efficiency: 79, utilization: 72 },
];

const distributionData = [
  { name: 'Processing', value: 35, color: '#0F1D4A' },
  { name: 'Completed', value: 42, color: '#10B981' },
  { name: 'Pending', value: 15, color: '#FF8329' },
  { name: 'Failed', value: 8, color: '#EF4444' },
];

const aiInsights = [
  {
    id: 1,
    title: 'Anomaly Detected in Transaction Pattern',
    description: 'Unusual spike in transaction volume detected at 14:30. Recommend investigation.',
    severity: 'high',
    confidence: 94,
  },
  {
    id: 2,
    title: 'Resource Optimization Opportunity',
    description: 'System capacity can be optimized by redistributing workflow load across servers.',
    severity: 'medium',
    confidence: 87,
  },
  {
    id: 3,
    title: 'Predictive Maintenance Alert',
    description: 'Database performance degradation predicted within 72 hours based on current trends.',
    severity: 'high',
    confidence: 91,
  },
];

export function Analytics() {
  const [timeRange, setTimeRange] = useState('24h');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedInsight, setExpandedInsight] = useState<number | null>(null);
  const [dismissedInsights, setDismissedInsights] = useState<Set<number>>(new Set());

  const timeRanges = ['1h', '24h', '7d', '30d'];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const handleDismissInsight = (id: number) => {
    setDismissedInsights(new Set([...dismissedInsights, id]));
  };

  const toggleInsight = (id: number) => {
    setExpandedInsight(expandedInsight === id ? null : id);
  };

  const cycleTimeRange = () => {
    const currentIndex = timeRanges.indexOf(timeRange);
    const nextIndex = (currentIndex + 1) % timeRanges.length;
    setTimeRange(timeRanges[nextIndex]);
  };

  const visibleInsights = aiInsights.filter(insight => !dismissedInsights.has(insight.id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 style={{ color: 'var(--tassir-navy)' }}>Analytics Intelligence</h1>
            <RoleBadge role="analyst" />
            <div 
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm"
              style={{ 
                background: 'rgba(66, 0, 166, 0.1)',
                color: 'var(--tassir-purple)',
                fontWeight: 500
              }}
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered
            </div>
          </div>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            Advanced analytics and intelligent insights for decision-making
          </p>
        </div>
        <div className="flex items-center gap-3">
          <TassirButton 
            variant="ghost" 
            size="sm"
            onClick={cycleTimeRange}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Last {timeRange === '1h' ? 'Hour' : timeRange === '24h' ? '24 Hours' : timeRange === '7d' ? '7 Days' : '30 Days'}
          </TassirButton>
          <TassirButton 
            variant="secondary" 
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </TassirButton>
          <TassirButton variant="secondary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </TassirButton>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="glass-panel-lg rounded-xl p-6" style={{ borderLeft: '4px solid var(--tassir-purple)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="p-2 rounded-lg"
            style={{ background: 'rgba(66, 0, 166, 0.1)' }}
          >
            <Brain className="w-6 h-6" style={{ color: 'var(--tassir-purple)' }} />
          </div>
          <div>
            <h2 style={{ color: 'var(--tassir-navy)' }}>Intelligent Insights</h2>
            <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
              AI-generated recommendations and anomaly detection
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {visibleInsights.map((insight) => (
            <div 
              key={insight.id}
              className="p-4 rounded-lg border"
              style={{ 
                borderColor: 'var(--tassir-glass-border)',
                background: 'rgba(255, 255, 255, 0.5)'
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <AlertCircle 
                    className="w-5 h-5" 
                    style={{ 
                      color: insight.severity === 'high' ? 'var(--tassir-orange)' : 'var(--tassir-info)'
                    }} 
                  />
                  <h4 style={{ color: 'var(--tassir-navy)' }}>{insight.title}</h4>
                </div>
                <div 
                  className="text-xs px-2 py-1 rounded"
                  style={{ 
                    background: 'rgba(66, 0, 166, 0.08)',
                    color: 'var(--tassir-purple)',
                    fontWeight: 500
                  }}
                >
                  {insight.confidence}% confidence
                </div>
              </div>
              <p className="text-sm ml-8" style={{ color: 'var(--tassir-text-secondary)' }}>
                {insight.description}
              </p>
              <div className="flex gap-2 mt-3 ml-8">
                <TassirButton variant="primary" size="sm">
                  Investigate
                </TassirButton>
                <TassirButton 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDismissInsight(insight.id)}
                >
                  Dismiss
                </TassirButton>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="mb-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>System Performance</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Real-time efficiency and utilization metrics
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--tassir-navy)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--tassir-navy)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUtilization" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--tassir-purple)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--tassir-purple)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis 
                dataKey="time" 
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
              <Area 
                type="monotone" 
                dataKey="efficiency" 
                stroke="var(--tassir-navy)" 
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorEfficiency)" 
              />
              <Area 
                type="monotone" 
                dataKey="utilization" 
                stroke="var(--tassir-purple)" 
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorUtilization)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="mb-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Status Distribution</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Current workflow breakdown
            </p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  background: 'white',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                  boxShadow: 'var(--tassir-glass-shadow)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {distributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-sm" 
                  style={{ background: item.color }}
                />
                <div>
                  <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    {item.name}
                  </div>
                  <div className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    {item.value}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Average Response Time
            </div>
            <TrendingUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
          </div>
          <div className="text-3xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
            142ms
          </div>
          <div className="text-xs mt-2" style={{ color: 'var(--tassir-success)' }}>
            ↓ 12% improvement
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Success Rate
            </div>
            <TrendingUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
          </div>
          <div className="text-3xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
            99.4%
          </div>
          <div className="text-xs mt-2" style={{ color: 'var(--tassir-success)' }}>
            ↑ 0.3% increase
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Active Processes
            </div>
            <div 
              className="px-2 py-1 rounded text-xs"
              style={{ 
                background: 'rgba(66, 0, 166, 0.1)',
                color: 'var(--tassir-purple)',
                fontWeight: 500
              }}
            >
              Live
            </div>
          </div>
          <div className="text-3xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
            2,847
          </div>
          <div className="text-xs mt-2" style={{ color: 'var(--tassir-text-muted)' }}>
            Updated 5s ago
          </div>
        </GlassCard>
      </div>
    </div>
  );
}