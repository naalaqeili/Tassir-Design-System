import { GlassCard } from "../components/GlassCard";
import { StatCard } from "../components/StatCard";
import { TassirButton } from "../components/TassirButton";
import { RoleBadge } from "../components/RoleBadge";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target,
  Download,
  Share2,
  Calendar
} from "lucide-react";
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

const revenueData = [
  { quarter: 'Q1 2025', revenue: 4200000, expenses: 2800000, target: 4000000 },
  { quarter: 'Q2 2025', revenue: 4800000, expenses: 3100000, target: 4500000 },
  { quarter: 'Q3 2025', revenue: 5200000, expenses: 3400000, target: 5000000 },
  { quarter: 'Q4 2025', revenue: 6100000, expenses: 3900000, target: 5800000 },
  { quarter: 'Q1 2026', revenue: 6800000, expenses: 4200000, target: 6500000 },
];

const departmentPerformance = [
  { dept: 'Operations', score: 94 },
  { dept: 'Technology', score: 88 },
  { dept: 'Finance', score: 92 },
  { dept: 'HR', score: 85 },
  { dept: 'Marketing', score: 79 },
];

const keyMetrics = [
  { label: 'Customer Satisfaction', value: '96.2%', trend: 'up', change: '+2.1%' },
  { label: 'Employee Retention', value: '94.8%', trend: 'up', change: '+1.4%' },
  { label: 'Operational Efficiency', value: '91.5%', trend: 'up', change: '+3.7%' },
  { label: 'Project Completion Rate', value: '88.3%', trend: 'down', change: '-1.2%' },
];

export function ExecutiveView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 style={{ color: 'var(--tassir-navy)' }}>Executive Dashboard</h1>
            <RoleBadge role="executive" />
          </div>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            High-level strategic insights and organizational performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <TassirButton variant="ghost" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Fiscal Year 2026
          </TassirButton>
          <TassirButton variant="secondary" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share Report
          </TassirButton>
          <TassirButton variant="primary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Executive Summary
          </TassirButton>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value="$6.8M"
          change={11.5}
          icon={<DollarSign className="w-5 h-5" />}
        />
        <StatCard
          title="Active Workforce"
          value="1,247"
          change={4.2}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="Strategic Objectives"
          value="12/15"
          icon={<Target className="w-5 h-5" />}
        />
        <StatCard
          title="Growth Rate"
          value="8.4%"
          change={2.1}
          icon={<TrendingUp className="w-5 h-5" />}
        />
      </div>

      {/* Revenue Performance */}
      <GlassCard variant="large">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 style={{ color: 'var(--tassir-navy)' }}>Financial Performance</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Quarterly revenue, expenses, and target comparison
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: 'var(--tassir-navy)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: 'var(--tassir-error)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>Expenses</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: 'var(--tassir-orange)' }} />
              <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>Target</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
            <XAxis 
              dataKey="quarter" 
              stroke="var(--tassir-text-muted)"
              style={{ fontSize: '0.875rem' }}
            />
            <YAxis 
              stroke="var(--tassir-text-muted)"
              style={{ fontSize: '0.875rem' }}
              tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
            />
            <Tooltip 
              contentStyle={{
                background: 'white',
                border: '1px solid var(--tassir-glass-border)',
                borderRadius: '8px',
                boxShadow: 'var(--tassir-glass-shadow)',
              }}
              formatter={(value: number) => `$${(value / 1000000).toFixed(2)}M`}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="var(--tassir-navy)" 
              strokeWidth={3}
              dot={{ fill: 'var(--tassir-navy)', r: 5 }}
            />
            <Line 
              type="monotone" 
              dataKey="expenses" 
              stroke="var(--tassir-error)" 
              strokeWidth={3}
              dot={{ fill: 'var(--tassir-error)', r: 5 }}
            />
            <Line 
              type="monotone" 
              dataKey="target" 
              stroke="var(--tassir-orange)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: 'var(--tassir-orange)', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Performance */}
        <GlassCard>
          <div className="mb-6">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Department Performance</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Organizational unit effectiveness scores
            </p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis 
                type="number"
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
                domain={[0, 100]}
              />
              <YAxis 
                dataKey="dept"
                type="category"
                stroke="var(--tassir-text-muted)"
                style={{ fontSize: '0.875rem' }}
                width={100}
              />
              <Tooltip 
                contentStyle={{
                  background: 'white',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                  boxShadow: 'var(--tassir-glass-shadow)',
                }}
              />
              <Bar dataKey="score" fill="var(--tassir-navy)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Key Metrics */}
        <GlassCard>
          <div className="mb-6">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Key Performance Indicators</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Critical organizational health metrics
            </p>
          </div>
          <div className="space-y-5">
            {keyMetrics.map((metric, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                    {metric.label}
                  </div>
                  <div className="flex items-center gap-2">
                    <span 
                      className="text-xs px-2 py-0.5 rounded"
                      style={{ 
                        background: metric.trend === 'up' 
                          ? 'rgba(16, 185, 129, 0.1)' 
                          : 'rgba(239, 68, 68, 0.1)',
                        color: metric.trend === 'up' 
                          ? 'var(--tassir-success)' 
                          : 'var(--tassir-error)',
                        fontWeight: 500
                      }}
                    >
                      {metric.change}
                    </span>
                    <span className="text-lg font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      {metric.value}
                    </span>
                  </div>
                </div>
                <div 
                  className="h-2 rounded-full overflow-hidden"
                  style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: metric.value,
                      background: metric.trend === 'up' 
                        ? 'var(--tassir-success)' 
                        : 'var(--tassir-orange)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Strategic Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="text-center">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(16, 185, 129, 0.1)' }}
            >
              <Target className="w-8 h-8" style={{ color: 'var(--tassir-success)' }} />
            </div>
            <div className="text-3xl font-semibold mb-2" style={{ color: 'var(--tassir-navy)' }}>
              80%
            </div>
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Strategic Goals Achieved
            </div>
            <div className="text-xs mt-2" style={{ color: 'var(--tassir-success)' }}>
              12 of 15 objectives completed
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-center">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(15, 29, 74, 0.1)' }}
            >
              <DollarSign className="w-8 h-8" style={{ color: 'var(--tassir-navy)' }} />
            </div>
            <div className="text-3xl font-semibold mb-2" style={{ color: 'var(--tassir-navy)' }}>
              $2.6M
            </div>
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Net Profit (Q1 2026)
            </div>
            <div className="text-xs mt-2" style={{ color: 'var(--tassir-orange)' }}>
              +14.2% vs previous quarter
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-center">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255, 131, 41, 0.1)' }}
            >
              <TrendingUp className="w-8 h-8" style={{ color: 'var(--tassir-orange)' }} />
            </div>
            <div className="text-3xl font-semibold mb-2" style={{ color: 'var(--tassir-navy)' }}>
              38.2%
            </div>
            <div className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              Operating Margin
            </div>
            <div className="text-xs mt-2" style={{ color: 'var(--tassir-success)' }}>
              Above industry average
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}