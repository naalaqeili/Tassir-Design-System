import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  RadialBarChart,
  RadialBar,
  Treemap,
  Funnel,
  FunnelChart,
  Sankey,
  Rectangle,
} from "recharts";
import {
  BarChart3,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Activity,
  TrendingUp,
  Calendar,
  Filter,
  Download,
  Settings,
  Maximize2,
  RefreshCw,
  Info,
  Eye,
  Grid3x3,
  Radio,
  Layers,
  Map,
  Globe,
  MapPin,
  Gauge,
  Thermometer,
  Target
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";

interface ChartData {
  name: string;
  value: number;
  value2?: number;
  value3?: number;
  uv?: number;
  pv?: number;
  amt?: number;
  fill?: string;
}

interface HeatmapData {
  day: string;
  hour: string;
  value: number;
}

interface GeoData {
  region: string;
  value: number;
  lat: number;
  lng: number;
}

export function ChartsVisualization() {
  const [selectedCategory, setSelectedCategory] = useState<"business" | "technical" | "analytics" | "comparison" | "advanced" | "maps">("business");
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">("30d");

  // Data for different chart types
  const lineChartData: ChartData[] = [
    { name: "Jan", value: 4000, value2: 2400, value3: 2400 },
    { name: "Feb", value: 3000, value2: 1398, value3: 2210 },
    { name: "Mar", value: 2000, value2: 9800, value3: 2290 },
    { name: "Apr", value: 2780, value2: 3908, value3: 2000 },
    { name: "May", value: 1890, value2: 4800, value3: 2181 },
    { name: "Jun", value: 2390, value2: 3800, value3: 2500 },
    { name: "Jul", value: 3490, value2: 4300, value3: 2100 },
    { name: "Aug", value: 4200, value2: 3200, value3: 2800 },
    { name: "Sep", value: 3800, value2: 4100, value3: 2600 },
    { name: "Oct", value: 4100, value2: 3900, value3: 2900 },
    { name: "Nov", value: 4500, value2: 4200, value3: 3100 },
    { name: "Dec", value: 5000, value2: 4800, value3: 3400 },
  ];

  const barChartData: ChartData[] = [
    { name: "Product A", value: 4000, value2: 2400 },
    { name: "Product B", value: 3000, value2: 1398 },
    { name: "Product C", value: 2000, value2: 9800 },
    { name: "Product D", value: 2780, value2: 3908 },
    { name: "Product E", value: 1890, value2: 4800 },
    { name: "Product F", value: 2390, value2: 3800 },
  ];

  const areaChartData: ChartData[] = [
    { name: "00:00", value: 2400, value2: 1400 },
    { name: "04:00", value: 1398, value2: 2210 },
    { name: "08:00", value: 9800, value2: 2290 },
    { name: "12:00", value: 3908, value2: 2000 },
    { name: "16:00", value: 4800, value2: 2181 },
    { name: "20:00", value: 3800, value2: 2500 },
    { name: "24:00", value: 4300, value2: 2100 },
  ];

  const pieChartData: ChartData[] = [
    { name: "Operations", value: 400, fill: "#0F1D4A" },
    { name: "Sales", value: 300, fill: "#FF8329" },
    { name: "Marketing", value: 300, fill: "#4200A6" },
    { name: "Support", value: 200, fill: "#3B82F6" },
    { name: "Development", value: 278, fill: "#10B981" },
    { name: "Research", value: 189, fill: "#F59E0B" },
  ];

  const radarChartData: ChartData[] = [
    { name: "Performance", value: 120, value2: 110 },
    { name: "Reliability", value: 98, value2: 130 },
    { name: "Security", value: 86, value2: 130 },
    { name: "Scalability", value: 99, value2: 100 },
    { name: "Usability", value: 85, value2: 90 },
    { name: "Efficiency", value: 65, value2: 85 },
  ];

  const scatterData: ChartData[] = [
    { name: "A", value: 100, value2: 200 },
    { name: "B", value: 120, value2: 100 },
    { name: "C", value: 170, value2: 300 },
    { name: "D", value: 140, value2: 250 },
    { name: "E", value: 150, value2: 400 },
    { name: "F", value: 110, value2: 280 },
    { name: "G", value: 180, value2: 200 },
    { name: "H", value: 130, value2: 350 },
    { name: "I", value: 160, value2: 150 },
    { name: "J", value: 190, value2: 320 },
  ];

  const radialBarData: ChartData[] = [
    { name: "Q1", value: 88, fill: "#0F1D4A" },
    { name: "Q2", value: 76, fill: "#4200A6" },
    { name: "Q3", value: 92, fill: "#FF8329" },
    { name: "Q4", value: 85, fill: "#3B82F6" },
  ];

  const treemapData = [
    { name: "North America", size: 68000, fill: "#0F1D4A" },
    { name: "Europe", size: 52000, fill: "#4200A6" },
    { name: "Asia Pacific", size: 95000, fill: "#FF8329" },
    { name: "Latin America", size: 28000, fill: "#3B82F6" },
    { name: "Middle East", size: 35000, fill: "#10B981" },
    { name: "Africa", size: 19000, fill: "#F59E0B" },
  ];

  const funnelData = [
    { name: "Visits", value: 10000, fill: "#0F1D4A" },
    { name: "Sign Ups", value: 5500, fill: "#1A2B5A" },
    { name: "Active Users", value: 3200, fill: "#4200A6" },
    { name: "Premium Users", value: 1800, fill: "#FF8329" },
    { name: "Advocates", value: 850, fill: "#10B981" },
  ];

  const composedData: ChartData[] = [
    { name: "Page A", uv: 590, pv: 800, amt: 1400 },
    { name: "Page B", uv: 868, pv: 967, amt: 1506 },
    { name: "Page C", uv: 1397, pv: 1098, amt: 989 },
    { name: "Page D", uv: 1480, pv: 1200, amt: 1228 },
    { name: "Page E", uv: 1520, pv: 1108, amt: 1100 },
    { name: "Page F", uv: 1400, pv: 680, amt: 1700 },
  ];

  // Heatmap data
  const heatmapData: HeatmapData[] = [];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = ["00", "04", "08", "12", "16", "20"];
  days.forEach((day) => {
    hours.forEach((hour) => {
      heatmapData.push({
        day,
        hour: `${hour}:00`,
        value: Math.floor(Math.random() * 100),
      });
    });
  });

  // Calendar heatmap data
  const calendarData = Array.from({ length: 365 }, (_, i) => ({
    date: new Date(2025, 0, i + 1).toISOString().split("T")[0],
    value: Math.floor(Math.random() * 100),
  }));

  // Geographic data
  const geoData: GeoData[] = [
    { region: "United States", value: 45000, lat: 37.0902, lng: -95.7129 },
    { region: "United Kingdom", value: 28000, lat: 55.3781, lng: -3.4360 },
    { region: "Germany", value: 32000, lat: 51.1657, lng: 10.4515 },
    { region: "France", value: 25000, lat: 46.2276, lng: 2.2137 },
    { region: "Japan", value: 38000, lat: 36.2048, lng: 138.2529 },
    { region: "Australia", value: 22000, lat: -25.2744, lng: 133.7751 },
    { region: "Canada", value: 19000, lat: 56.1304, lng: -106.3468 },
    { region: "China", value: 52000, lat: 35.8617, lng: 104.1954 },
    { region: "India", value: 41000, lat: 20.5937, lng: 78.9629 },
    { region: "Brazil", value: 30000, lat: -14.2350, lng: -51.9253 },
  ];

  // Gauge data
  const gauges = [
    { name: "CPU Usage", value: 67, max: 100, color: "#0F1D4A" },
    { name: "Memory", value: 82, max: 100, color: "#FF8329" },
    { name: "Disk I/O", value: 45, max: 100, color: "#4200A6" },
    { name: "Network", value: 91, max: 100, color: "#10B981" },
  ];

  // Sankey-like flow data (using bars to represent)
  const flowData = [
    { source: "Organic", target: "Home Page", value: 3500 },
    { source: "Paid", target: "Home Page", value: 2200 },
    { source: "Referral", target: "Home Page", value: 1800 },
    { source: "Social", target: "Home Page", value: 1500 },
    { source: "Home Page", target: "Product", value: 4800 },
    { source: "Home Page", target: "Blog", value: 2400 },
    { source: "Home Page", target: "Contact", value: 1800 },
  ];

  const customTooltipStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    border: "1px solid rgba(15, 29, 74, 0.1)",
    borderRadius: "8px",
    padding: "12px",
    boxShadow: "0 4px 24px rgba(15, 29, 74, 0.08)",
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={customTooltipStyle}>
          <p className="text-sm font-medium text-[var(--tassir-navy)] mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs text-[var(--tassir-text-secondary)]">
              <span style={{ color: entry.color }}>{entry.name}: </span>
              <span className="font-medium">{entry.value.toLocaleString()}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const getHeatmapColor = (value: number) => {
    if (value < 25) return "#E9EEF7";
    if (value < 50) return "#93A8D0";
    if (value < 75) return "#4200A6";
    return "#0F1D4A";
  };

  const chartCategories = [
    { id: "business", label: "Business Intelligence", icon: BarChart3 },
    { id: "technical", label: "Technical Metrics", icon: Activity },
    { id: "analytics", label: "Advanced Analytics", icon: TrendingUp },
    { id: "comparison", label: "Comparison Views", icon: Layers },
    { id: "advanced", label: "Advanced Charts", icon: Gauge },
    { id: "maps", label: "Maps & Geography", icon: Map },
  ];

  const GaugeChart = ({ name, value, max, color }: { name: string; value: number; max: number; color: string }) => {
    const percentage = (value / max) * 100;
    const angle = (percentage / 100) * 180;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-full h-32">
          <svg viewBox="0 0 200 100" className="w-full h-full">
            {/* Background arc */}
            <path
              d="M 20 90 A 80 80 0 0 1 180 90"
              fill="none"
              stroke="#E9EEF7"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Value arc */}
            <path
              d="M 20 90 A 80 80 0 0 1 180 90"
              fill="none"
              stroke={color}
              strokeWidth="20"
              strokeLinecap="round"
              strokeDasharray={`${(angle / 180) * 251.2} 251.2`}
              style={{ transition: "stroke-dasharray 1s ease" }}
            />
            {/* Center text */}
            <text
              x="100"
              y="70"
              textAnchor="middle"
              className="text-2xl font-semibold"
              fill="#0F1D4A"
            >
              {value}%
            </text>
          </svg>
        </div>
        <div className="text-sm font-medium text-[var(--tassir-navy)] mt-2">{name}</div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[var(--tassir-navy)] mb-1">Charts & Visualization</h1>
              <p className="text-[var(--tassir-text-secondary)] text-sm">
                Comprehensive data visualization library with enterprise-grade charts and maps
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass-panel px-3 py-2 rounded-lg flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="bg-transparent text-sm text-[var(--tassir-navy)] outline-none cursor-pointer"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
          <button className="glass-panel px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <Filter className="w-4 h-4 text-[var(--tassir-navy)]" />
            <span className="text-sm text-[var(--tassir-text-primary)]">Filters</span>
          </button>
          <button className="glass-panel px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <Download className="w-4 h-4 text-[var(--tassir-navy)]" />
            <span className="text-sm text-[var(--tassir-text-primary)]">Export</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Total Revenue</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">$2.4M</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <TrendingUp className="w-3 h-3" />
                <span>+12.5% from last month</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[var(--tassir-navy)]/10 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-[var(--tassir-navy)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Active Users</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">18,234</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <TrendingUp className="w-3 h-3" />
                <span>+8.2% growth</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[var(--tassir-purple)]/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-[var(--tassir-purple)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Conversion Rate</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">24.8%</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <TrendingUp className="w-3 h-3" />
                <span>+3.1% increase</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[var(--tassir-orange)]/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[var(--tassir-orange)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Performance Score</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">92.5</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-info)]">
                <Activity className="w-3 h-3" />
                <span>Excellent rating</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[var(--tassir-info)]/10 flex items-center justify-center">
              <LineChartIcon className="w-5 h-5 text-[var(--tassir-info)]" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Category Navigation */}
      <GlassCard className="p-1">
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-1">
          {chartCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-[var(--tassir-navy)] text-white shadow-lg"
                    : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden lg:inline">{category.label}</span>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Business Intelligence Charts */}
      {selectedCategory === "business" && (
        <div className="space-y-6">
          {/* Line Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Revenue Trends</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Monthly revenue comparison across quarters</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                  <RefreshCw className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                </button>
                <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                  <Maximize2 className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                </button>
                <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                  <Settings className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#0F1D4A" strokeWidth={2} name="Revenue" dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="value2" stroke="#FF8329" strokeWidth={2} name="Expenses" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="value3" stroke="#4200A6" strokeWidth={2} name="Profit" dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Bar Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Product Performance</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Sales and target comparison by product line</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                  <Info className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="value" fill="#0F1D4A" name="Actual Sales" radius={[8, 8, 0, 0]} />
                <Bar dataKey="value2" fill="#FF8329" name="Target" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Pie and Radial Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <div className="mb-6">
                <h3 className="text-[var(--tassir-navy)] mb-1">Department Distribution</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Resource allocation by department</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="mb-6">
                <h3 className="text-[var(--tassir-navy)] mb-1">Quarterly Goals</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Achievement percentage by quarter</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="10%"
                  outerRadius="90%"
                  barSize={20}
                  data={radialBarData}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={10}
                    label={{ position: 'insideStart', fill: '#fff', fontSize: 12 }}
                  />
                  <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                </RadialBarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Technical Metrics Charts */}
      {selectedCategory === "technical" && (
        <div className="space-y-6">
          {/* Area Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">System Performance</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">24-hour system load and response time</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-[var(--tassir-success)]/10 text-[var(--tassir-success)] font-medium">
                  Live
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={areaChartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F1D4A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0F1D4A" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF8329" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF8329" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="#0F1D4A" fillOpacity={1} fill="url(#colorValue)" name="CPU Load" />
                <Area type="monotone" dataKey="value2" stroke="#FF8329" fillOpacity={1} fill="url(#colorValue2)" name="Memory Usage" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Radar Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">System Health Metrics</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Current vs. optimal performance indicators</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarChartData}>
                <PolarGrid stroke="rgba(15, 29, 74, 0.2)" />
                <PolarAngleAxis dataKey="name" style={{ fontSize: 12, fill: '#5A6B8C' }} />
                <PolarRadiusAxis style={{ fontSize: 12 }} />
                <Radar name="Current" dataKey="value" stroke="#0F1D4A" fill="#0F1D4A" fillOpacity={0.3} />
                <Radar name="Optimal" dataKey="value2" stroke="#4200A6" fill="#4200A6" fillOpacity={0.3} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Composed Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Multi-Metric Analysis</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Combined view of multiple performance indicators</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={composedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="pv" fill="#0F1D4A" name="Page Views" radius={[8, 8, 0, 0]} />
                <Line type="monotone" dataKey="uv" stroke="#FF8329" strokeWidth={2} name="Unique Visitors" />
                <Line type="monotone" dataKey="amt" stroke="#4200A6" strokeWidth={2} name="Average Time" />
              </ComposedChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>
      )}

      {/* Advanced Analytics Charts */}
      {selectedCategory === "analytics" && (
        <div className="space-y-6">
          {/* Scatter Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Correlation Analysis</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">User engagement vs. conversion rate correlation</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="value" name="Engagement Score" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis dataKey="value2" name="Conversion Rate" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Scatter name="Data Points" data={scatterData} fill="#0F1D4A">
                  {scatterData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0F1D4A' : '#FF8329'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Treemap */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Market Distribution</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Revenue by geographic region</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <Treemap
                data={treemapData}
                dataKey="size"
                aspectRatio={4 / 3}
                stroke="#fff"
                fill="#0F1D4A"
                content={({ x, y, width, height, name, size }: any) => (
                  <g>
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      style={{
                        fill: treemapData.find(d => d.name === name)?.fill || '#0F1D4A',
                        stroke: '#fff',
                        strokeWidth: 2,
                      }}
                    />
                    {width > 80 && height > 40 && (
                      <>
                        <text
                          x={x + width / 2}
                          y={y + height / 2 - 8}
                          textAnchor="middle"
                          fill="#fff"
                          fontSize={14}
                          fontWeight="600"
                        >
                          {name}
                        </text>
                        <text
                          x={x + width / 2}
                          y={y + height / 2 + 12}
                          textAnchor="middle"
                          fill="#fff"
                          fontSize={12}
                        >
                          ${(size / 1000).toFixed(0)}k
                        </text>
                      </>
                    )}
                  </g>
                )}
              />
            </ResponsiveContainer>
          </GlassCard>

          {/* Funnel Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Conversion Funnel</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">User journey from visit to advocacy</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <FunnelChart>
                <Tooltip content={<CustomTooltip />} />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive
                  label={({ name, value }) => `${name}: ${value.toLocaleString()}`}
                  labelLine
                >
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>
      )}

      {/* Comparison Views */}
      {selectedCategory === "comparison" && (
        <div className="space-y-6">
          {/* Stacked Bar Chart */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Year-over-Year Comparison</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Monthly performance comparison: 2024 vs 2025</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="value" stackId="a" fill="#0F1D4A" name="2024" radius={[0, 0, 0, 0]} />
                <Bar dataKey="value2" stackId="a" fill="#FF8329" name="2025" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Multi-line Comparison */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Multi-Series Trend Analysis</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Comparative performance across three key metrics</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#0F1D4A" strokeWidth={3} name="Primary Metric" />
                <Line type="monotone" dataKey="value2" stroke="#FF8329" strokeWidth={3} name="Secondary Metric" strokeDasharray="5 5" />
                <Line type="monotone" dataKey="value3" stroke="#4200A6" strokeWidth={3} name="Tertiary Metric" strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Grouped Bar Comparison */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Side-by-Side Performance</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Direct comparison of actual vs projected values</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="value" fill="#0F1D4A" name="Actual" radius={[8, 8, 0, 0]} />
                <Bar dataKey="value2" fill="#4200A6" name="Projected" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Stacked Area Comparison */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[var(--tassir-navy)] mb-1">Cumulative Growth</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Stacked view of growth components over time</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
                <XAxis dataKey="name" stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <YAxis stroke="#5A6B8C" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stackId="1" stroke="#0F1D4A" fill="#0F1D4A" fillOpacity={0.8} name="Organic" />
                <Area type="monotone" dataKey="value2" stackId="1" stroke="#FF8329" fill="#FF8329" fillOpacity={0.8} name="Paid" />
                <Area type="monotone" dataKey="value3" stackId="1" stroke="#4200A6" fill="#4200A6" fillOpacity={0.8} name="Referral" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>
      )}

      {/* Advanced Charts */}
      {selectedCategory === "advanced" && (
        <div className="space-y-6">
          {/* Gauge Charts */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">System Resource Gauges</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Real-time system resource utilization</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {gauges.map((gauge) => (
                <GlassCard key={gauge.name} className="p-4">
                  <GaugeChart {...gauge} />
                </GlassCard>
              ))}
            </div>
          </GlassCard>

          {/* Heatmap */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Activity Heatmap</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">User activity patterns by day and hour</p>
            </div>
            <div className="overflow-x-auto">
              <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${hours.length + 1}, minmax(60px, 1fr))` }}>
                {/* Header */}
                <div className="text-xs font-medium text-[var(--tassir-text-secondary)] p-2"></div>
                {hours.map((hour) => (
                  <div key={hour} className="text-xs font-medium text-[var(--tassir-text-secondary)] text-center p-2">
                    {hour}:00
                  </div>
                ))}
                {/* Data rows */}
                {days.map((day) => (
                  <>
                    <div key={`label-${day}`} className="text-xs font-medium text-[var(--tassir-text-secondary)] p-2 flex items-center">
                      {day}
                    </div>
                    {hours.map((hour) => {
                      const dataPoint = heatmapData.find((d) => d.day === day && d.hour === `${hour}:00`);
                      const value = dataPoint?.value || 0;
                      return (
                        <div
                          key={`${day}-${hour}`}
                          className="aspect-square rounded transition-all hover:scale-110 cursor-pointer flex items-center justify-center text-xs font-medium"
                          style={{ backgroundColor: getHeatmapColor(value), color: value > 50 ? "#fff" : "#0F1D4A" }}
                          title={`${day} ${hour}:00 - ${value}%`}
                        >
                          {value}
                        </div>
                      );
                    })}
                  </>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mt-6">
              <span className="text-xs text-[var(--tassir-text-secondary)]">Low</span>
              <div className="flex gap-1">
                {[0, 25, 50, 75].map((val) => (
                  <div key={val} className="w-6 h-6 rounded" style={{ backgroundColor: getHeatmapColor(val) }} />
                ))}
              </div>
              <span className="text-xs text-[var(--tassir-text-secondary)]">High</span>
            </div>
          </GlassCard>

          {/* Calendar Heatmap */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Year Activity Calendar</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Daily activity visualization for 2025</p>
            </div>
            <div className="overflow-x-auto">
              <div className="inline-grid gap-1" style={{ gridTemplateColumns: "repeat(53, 14px)" }}>
                {calendarData.slice(0, 371).map((data, index) => {
                  const value = data.value;
                  return (
                    <div
                      key={index}
                      className="w-3 h-3 rounded-sm transition-all hover:scale-150 cursor-pointer"
                      style={{ backgroundColor: getHeatmapColor(value) }}
                      title={`${data.date}: ${value}%`}
                    />
                  );
                })}
              </div>
            </div>
          </GlassCard>

          {/* Progress Rings */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Project Completion Status</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Current progress on major initiatives</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Platform Upgrade", value: 78, color: "#0F1D4A" },
                { name: "Security Audit", value: 92, color: "#FF8329" },
                { name: "UX Redesign", value: 65, color: "#4200A6" },
                { name: "API Migration", value: 45, color: "#10B981" },
              ].map((project) => (
                <div key={project.name} className="flex flex-col items-center">
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#E9EEF7"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={project.color}
                        strokeWidth="8"
                        strokeDasharray={`${(project.value / 100) * 251.2} 251.2`}
                        strokeLinecap="round"
                        style={{ transition: "stroke-dasharray 1s ease" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-semibold text-[var(--tassir-navy)]">{project.value}%</span>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-[var(--tassir-navy)] mt-3 text-center">{project.name}</div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Bullet Chart */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">KPI Performance Dashboard</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Current performance vs. targets and ranges</p>
            </div>
            <div className="space-y-6">
              {[
                { name: "Revenue Growth", current: 78, target: 85, poor: 50, good: 70, excellent: 90 },
                { name: "Customer Satisfaction", current: 92, target: 90, poor: 60, good: 80, excellent: 95 },
                { name: "System Uptime", current: 99.5, target: 99, poor: 95, good: 98, excellent: 99.9 },
                { name: "Response Time", current: 65, target: 80, poor: 40, good: 70, excellent: 90 },
              ].map((kpi) => (
                <div key={kpi.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--tassir-navy)]">{kpi.name}</span>
                    <span className="text-sm font-semibold text-[var(--tassir-navy)]">{kpi.current}%</span>
                  </div>
                  <div className="relative h-8">
                    {/* Background ranges */}
                    <div className="absolute inset-0 flex">
                      <div className="h-full bg-red-100" style={{ width: `${kpi.poor}%` }} />
                      <div className="h-full bg-yellow-100" style={{ width: `${kpi.good - kpi.poor}%` }} />
                      <div className="h-full bg-green-100" style={{ width: `${100 - kpi.good}%` }} />
                    </div>
                    {/* Target marker */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-[var(--tassir-navy)]"
                      style={{ left: `${kpi.target}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-[var(--tassir-navy)] rotate-45" />
                    </div>
                    {/* Current value bar */}
                    <div
                      className="absolute top-1 bottom-1 bg-[var(--tassir-orange)] rounded"
                      style={{ width: `${kpi.current}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* Maps & Geography */}
      {selectedCategory === "maps" && (
        <div className="space-y-6">
          {/* Geographic Point Map */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Global Distribution Map</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Revenue distribution across regions</p>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-[var(--tassir-section)] to-[var(--tassir-canvas)] rounded-lg overflow-hidden">
              {/* Simple world map representation */}
              <svg viewBox="0 0 1000 500" className="w-full h-full">
                {/* Simplified continents */}
                <path
                  d="M150,150 Q200,100 300,120 L350,140 L400,130 L450,150 L400,180 L350,200 L280,190 L200,180 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M500,120 L580,110 L650,130 L680,180 L660,220 L600,230 L540,210 L500,180 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M700,180 L780,160 L850,180 L880,240 L840,290 L760,300 L700,270 L680,220 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M150,280 L220,270 L280,290 L300,340 L260,380 L190,370 L150,340 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M350,300 L420,290 L480,310 L500,360 L460,400 L390,390 L350,350 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M750,320 L820,310 L870,330 L880,370 L840,400 L770,390 L740,360 Z"
                  fill="rgba(15, 29, 74, 0.1)"
                  stroke="rgba(15, 29, 74, 0.2)"
                  strokeWidth="1"
                />

                {/* Data points */}
                {geoData.map((location, index) => {
                  const x = 100 + (index % 5) * 180 + Math.random() * 50;
                  const y = 100 + Math.floor(index / 5) * 150 + Math.random() * 80;
                  const size = (location.value / 1000) * 0.5;

                  return (
                    <g key={location.region}>
                      {/* Pulse effect */}
                      <circle cx={x} cy={y} r={size + 5} fill="#FF8329" opacity="0.2">
                        <animate
                          attributeName="r"
                          from={size}
                          to={size + 15}
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.5"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      {/* Main point */}
                      <circle cx={x} cy={y} r={size} fill="#FF8329" stroke="#fff" strokeWidth="2" />
                      {/* Label */}
                      <text
                        x={x}
                        y={y - size - 8}
                        textAnchor="middle"
                        className="text-xs font-medium"
                        fill="#0F1D4A"
                      >
                        ${(location.value / 1000).toFixed(0)}k
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </GlassCard>

          {/* Regional Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <div className="mb-6">
                <h3 className="text-[var(--tassir-navy)] mb-1">Top Regions by Revenue</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Ranked performance by geographic area</p>
              </div>
              <div className="space-y-4">
                {geoData
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 8)
                  .map((region, index) => (
                    <div key={region.region} className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--tassir-navy)] text-white text-xs font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-[var(--tassir-navy)]">{region.region}</span>
                          <span className="text-sm font-semibold text-[var(--tassir-navy)]">
                            ${(region.value / 1000).toFixed(1)}k
                          </span>
                        </div>
                        <div className="h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[var(--tassir-navy)] to-[var(--tassir-purple)] rounded-full transition-all duration-500"
                            style={{ width: `${(region.value / Math.max(...geoData.map((d) => d.value))) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="mb-6">
                <h3 className="text-[var(--tassir-navy)] mb-1">Regional Market Share</h3>
                <p className="text-sm text-[var(--tassir-text-secondary)]">Distribution of total revenue by region</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={geoData.slice(0, 6).map((item, idx) => ({
                      name: item.region,
                      value: item.value,
                      fill: [
                        "#0F1D4A",
                        "#FF8329",
                        "#4200A6",
                        "#3B82F6",
                        "#10B981",
                        "#F59E0B",
                      ][idx],
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name.split(" ")[0]} ${(percent * 100).toFixed(0)}%`}
                  >
                    {geoData.slice(0, 6).map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          [
                            "#0F1D4A",
                            "#FF8329",
                            "#4200A6",
                            "#3B82F6",
                            "#10B981",
                            "#F59E0B",
                          ][index]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>

          {/* Choropleth-style Map */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Heat Intensity Map</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Activity intensity across major metropolitan areas</p>
            </div>
            <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
              {Array.from({ length: 64 }, (_, i) => {
                const value = Math.floor(Math.random() * 100);
                return (
                  <div
                    key={i}
                    className="aspect-square rounded-lg transition-all hover:scale-110 cursor-pointer flex items-center justify-center"
                    style={{
                      backgroundColor: getHeatmapColor(value),
                      color: value > 50 ? "#fff" : "#0F1D4A",
                    }}
                    title={`Zone ${i + 1}: ${value}%`}
                  >
                    <span className="text-xs font-medium">{value}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Network/Connection Map */}
          <GlassCard className="p-6">
            <div className="mb-6">
              <h3 className="text-[var(--tassir-navy)] mb-1">Network Connectivity Map</h3>
              <p className="text-sm text-[var(--tassir-text-secondary)]">Data flow between regional nodes</p>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-[var(--tassir-canvas)] to-[var(--tassir-section)] rounded-lg overflow-hidden p-8">
              <svg viewBox="0 0 800 400" className="w-full h-full">
                {/* Connection lines */}
                <g opacity="0.3">
                  <line x1="150" y1="150" x2="400" y2="200" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="150" y1="150" x2="650" y2="150" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="400" y1="200" x2="650" y2="150" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="400" y1="200" x2="500" y2="300" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="650" y1="150" x2="500" y2="300" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="150" y1="150" x2="250" y2="320" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="250" y1="320" x2="500" y2="300" stroke="#0F1D4A" strokeWidth="2" strokeDasharray="5,5" />
                </g>

                {/* Nodes */}
                {[
                  { x: 150, y: 150, label: "US West", value: 45, color: "#0F1D4A" },
                  { x: 400, y: 200, label: "US East", value: 52, color: "#FF8329" },
                  { x: 650, y: 150, label: "Europe", value: 38, color: "#4200A6" },
                  { x: 500, y: 300, label: "Asia", value: 61, color: "#10B981" },
                  { x: 250, y: 320, label: "S. America", value: 28, color: "#3B82F6" },
                ].map((node) => (
                  <g key={node.label}>
                    {/* Pulse ring */}
                    <circle cx={node.x} cy={node.y} r="30" fill={node.color} opacity="0.1">
                      <animate attributeName="r" from="20" to="40" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.3" to="0" dur="3s" repeatCount="indefinite" />
                    </circle>
                    {/* Main node */}
                    <circle cx={node.x} cy={node.y} r="25" fill={node.color} stroke="#fff" strokeWidth="3" />
                    {/* Value text */}
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-sm font-bold"
                      fill="#fff"
                    >
                      {node.value}%
                    </text>
                    {/* Label */}
                    <text
                      x={node.x}
                      y={node.y + 45}
                      textAnchor="middle"
                      className="text-xs font-medium"
                      fill="#0F1D4A"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Chart Legend */}
      <GlassCard className="p-6">
        <h4 className="text-[var(--tassir-navy)] mb-4">Chart Color System</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#0F1D4A' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Navy</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">Primary</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#FF8329' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Orange</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">Accent</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#4200A6' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Purple</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">AI Features</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#3B82F6' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Blue</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">Info</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#10B981' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Green</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">Success</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#F59E0B' }} />
            <div>
              <div className="text-xs font-medium text-[var(--tassir-navy)]">Amber</div>
              <div className="text-xs text-[var(--tassir-text-muted)]">Warning</div>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
