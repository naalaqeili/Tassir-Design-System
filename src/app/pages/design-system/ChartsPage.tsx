import { BarChart3, TrendingUp, PieChart, Activity } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart as RePieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

export default function ChartsPage() {
  const lineData = [
    { month: 'Jan', users: 400, revenue: 2400 },
    { month: 'Feb', users: 300, revenue: 2210 },
    { month: 'Mar', users: 600, revenue: 2900 },
    { month: 'Apr', users: 800, revenue: 3200 },
    { month: 'May', users: 700, revenue: 3800 },
    { month: 'Jun', users: 900, revenue: 4300 },
  ];

  const barData = [
    { name: 'Engineering', value: 45 },
    { name: 'Operations', value: 32 },
    { name: 'Executive', value: 15 },
    { name: 'HR', value: 28 },
    { name: 'Finance', value: 22 },
  ];

  const pieData = [
    { name: 'Active', value: 65 },
    { name: 'Inactive', value: 25 },
    { name: 'Pending', value: 10 },
  ];

  const COLORS = ['#0F1D4A', '#FF8329', '#4200A6', '#22C55E', '#3B82F6'];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Charts & Data Visualization</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Interactive charts and graphs using Recharts for executive dashboards and analytics.
        </p>
      </div>

      {/* Line Charts */}
      <ComponentShowcase
        title="Line Charts"
        description="Trend visualization over time"
        icon={TrendingUp}
      >
        <div className="tassir-card p-6">
          <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>User Growth & Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--tassir-glass-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <YAxis 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'var(--tassir-glass-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="users" 
                stroke="var(--tassir-navy)" 
                strokeWidth={2}
                name="Users"
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="var(--tassir-orange)" 
                strokeWidth={2}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ComponentShowcase>

      {/* Bar Charts */}
      <ComponentShowcase
        title="Bar Charts"
        description="Comparative data visualization"
        icon={BarChart3}
      >
        <div className="tassir-card p-6">
          <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--tassir-glass-border)" />
              <XAxis 
                dataKey="name" 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <YAxis 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'var(--tassir-glass-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill="var(--tassir-navy)" name="Employees" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ComponentShowcase>

      {/* Area Charts */}
      <ComponentShowcase
        title="Area Charts"
        description="Filled trend visualization"
        icon={Activity}
      >
        <div className="tassir-card p-6">
          <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Performance Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={lineData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--tassir-navy)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--tassir-navy)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--tassir-glass-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <YAxis 
                stroke="var(--tassir-text-secondary)"
                style={{ fontSize: '0.875rem' }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'var(--tassir-glass-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="users" 
                stroke="var(--tassir-navy)" 
                fillOpacity={1} 
                fill="url(#colorUsers)"
                name="Users"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ComponentShowcase>

      {/* Pie Charts */}
      <ComponentShowcase
        title="Pie Charts"
        description="Proportional data visualization"
        icon={PieChart}
      >
        <div className="tassir-card p-6">
          <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>User Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  background: 'var(--tassir-glass-bg)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--tassir-glass-border)',
                  borderRadius: '8px',
                }}
              />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </ComponentShowcase>

      {/* Sparklines */}
      <ComponentShowcase
        title="Sparklines & Mini Charts"
        description="Compact inline trend indicators"
        icon={Activity}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Daily Active Users', value: '3,421', trend: [20, 30, 25, 40, 35, 50, 45] },
            { title: 'System Performance', value: '98.5%', trend: [95, 96, 97, 96, 98, 99, 98] },
            { title: 'API Requests', value: '142K', trend: [100, 120, 110, 150, 140, 160, 142] },
          ].map((item) => (
            <div key={item.title} className="tassir-card p-6 space-y-3">
              <h4 style={{ color: 'var(--tassir-text-secondary)' }}>{item.title}</h4>
              <div className="text-3xl font-bold" style={{ color: 'var(--tassir-navy)' }}>
                {item.value}
              </div>
              <ResponsiveContainer width="100%" height={60}>
                <LineChart data={item.trend.map((v, i) => ({ value: v }))}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="var(--tassir-orange)" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      {/* Gauge Charts */}
      <ComponentShowcase
        title="Progress Indicators"
        description="Circular and linear progress visualization"
        icon={Activity}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'CPU Usage', value: 65, max: 100, color: 'var(--tassir-success)' },
            { label: 'Memory', value: 82, max: 100, color: 'var(--tassir-warning)' },
            { label: 'Disk Space', value: 45, max: 100, color: 'var(--tassir-info)' },
          ].map((item) => (
            <div key={item.label} className="tassir-card p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 style={{ color: 'var(--tassir-navy)' }}>{item.label}</h4>
                <span className="text-2xl font-bold" style={{ color: item.color }}>
                  {item.value}%
                </span>
              </div>
              <div className="relative h-3 rounded-full" style={{ background: 'var(--tassir-section)' }}>
                <div 
                  className="absolute inset-y-0 left-0 rounded-full transition-all"
                  style={{ 
                    width: `${item.value}%`,
                    background: item.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      {/* Heatmap */}
      <ComponentShowcase
        title="Heatmaps"
        description="Density and intensity visualization"
        icon={Activity}
      >
        <div className="tassir-card p-6">
          <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Weekly Activity Heatmap</h3>
          <div className="space-y-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="flex items-center gap-4">
                <div className="w-12 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {day}
                </div>
                <div className="flex gap-2 flex-1">
                  {Array.from({ length: 24 }, (_, i) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={i}
                        className="flex-1 h-8 rounded transition-all hover:scale-110 cursor-pointer"
                        style={{
                          background: intensity > 0.7 ? 'var(--tassir-navy)' :
                                    intensity > 0.4 ? 'var(--tassir-orange)' :
                                    intensity > 0.2 ? 'var(--tassir-section)' :
                                    'var(--tassir-glass-bg)',
                          opacity: 0.3 + (intensity * 0.7)
                        }}
                        title={`${i}:00 - ${intensity.toFixed(2)}`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
