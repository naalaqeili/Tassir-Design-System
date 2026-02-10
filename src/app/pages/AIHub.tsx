import { useState } from "react";
import { 
  Sparkles, 
  Brain, 
  MessageSquare, 
  TrendingUp, 
  Target, 
  Zap, 
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  FileText,
  BarChart3,
  Shield,
  Search,
  Settings,
  Lightbulb,
  GitBranch,
  Filter,
  Database,
  Activity,
  ArrowRight,
  ChevronRight,
  Cpu,
  Network,
  Bot,
  Wand2,
  Eye,
  Bell,
  PieChart,
  LineChart
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";

interface Insight {
  id: string;
  title: string;
  description: string;
  confidence: number;
  impact: "high" | "medium" | "low";
  category: string;
  timestamp: string;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "critical" | "high" | "medium" | "low";
  estimatedImpact: string;
  actionable: boolean;
}

interface PredictiveAlert {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  description: string;
  probability: number;
  timeframe: string;
}

interface AutomationTask {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  executionCount: number;
  lastRun: string;
  efficiency: number;
}

export function AIHub() {
  const [selectedTab, setSelectedTab] = useState<"insights" | "chat" | "predictions" | "automation" | "analytics">("insights");
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "ai"; content: string; timestamp: string }>>([
    { role: "ai", content: "Hello! I'm your AI assistant. How can I help you analyze your data today?", timestamp: new Date().toISOString() }
  ]);
  const [chatInput, setChatInput] = useState("");

  // Mock data
  const insights: Insight[] = [
    {
      id: "1",
      title: "Anomaly Detected in Transaction Volume",
      description: "Transaction volume decreased by 23% compared to the same period last month. This deviation is statistically significant and requires attention.",
      confidence: 94,
      impact: "high",
      category: "Operations",
      timestamp: "2 hours ago"
    },
    {
      id: "2",
      title: "User Engagement Pattern Shift",
      description: "Peak usage hours have shifted from 9-11 AM to 2-4 PM over the past two weeks, indicating a behavioral change in your user base.",
      confidence: 87,
      impact: "medium",
      category: "User Behavior",
      timestamp: "5 hours ago"
    },
    {
      id: "3",
      title: "Resource Optimization Opportunity",
      description: "Server utilization shows 40% idle capacity during non-peak hours. Consider dynamic scaling to reduce operational costs.",
      confidence: 91,
      impact: "medium",
      category: "Infrastructure",
      timestamp: "1 day ago"
    },
    {
      id: "4",
      title: "Security Pattern Recognition",
      description: "Successfully identified and blocked 127 potential security threats using behavioral pattern analysis. No action required.",
      confidence: 98,
      impact: "high",
      category: "Security",
      timestamp: "3 hours ago"
    }
  ];

  const recommendations: Recommendation[] = [
    {
      id: "1",
      title: "Implement Predictive Maintenance Schedule",
      description: "Based on equipment performance data, implementing a predictive maintenance schedule could reduce downtime by 35% and extend asset lifespan.",
      priority: "high",
      estimatedImpact: "35% reduction in downtime",
      actionable: true
    },
    {
      id: "2",
      title: "Optimize Workflow Routing",
      description: "AI analysis suggests reallocating 3 workflow stages could reduce average processing time from 4.2 days to 2.8 days.",
      priority: "medium",
      estimatedImpact: "33% faster processing",
      actionable: true
    },
    {
      id: "3",
      title: "Enhance User Onboarding Process",
      description: "User behavior analysis indicates that adding contextual help at step 3 could improve completion rates by 28%.",
      priority: "medium",
      estimatedImpact: "28% higher completion",
      actionable: true
    },
    {
      id: "4",
      title: "Update Security Protocols",
      description: "Recent threat intelligence suggests updating authentication protocols to include biometric verification for high-risk operations.",
      priority: "critical",
      estimatedImpact: "42% risk reduction",
      actionable: true
    }
  ];

  const predictiveAlerts: PredictiveAlert[] = [
    {
      id: "1",
      type: "warning",
      title: "Projected Resource Shortage",
      description: "Current growth trends suggest server capacity will reach 85% utilization within 45 days.",
      probability: 87,
      timeframe: "45 days"
    },
    {
      id: "2",
      type: "info",
      title: "Expected Traffic Surge",
      description: "Historical patterns indicate a 40% increase in user activity expected during the upcoming period.",
      probability: 76,
      timeframe: "14 days"
    },
    {
      id: "3",
      type: "success",
      title: "Efficiency Milestone Approaching",
      description: "System optimizations are on track to achieve 95% automation efficiency target by month end.",
      probability: 92,
      timeframe: "18 days"
    }
  ];

  const automationTasks: AutomationTask[] = [
    {
      id: "1",
      name: "Intelligent Report Generation",
      description: "Automatically generates weekly executive reports with AI-powered insights and recommendations",
      status: "active",
      executionCount: 156,
      lastRun: "2 hours ago",
      efficiency: 96
    },
    {
      id: "2",
      name: "Smart Data Classification",
      description: "Classifies and tags incoming data using machine learning models for improved searchability",
      status: "active",
      executionCount: 2847,
      lastRun: "15 minutes ago",
      efficiency: 94
    },
    {
      id: "3",
      name: "Anomaly Detection & Alerts",
      description: "Monitors system metrics and user behavior to detect and alert on anomalies in real-time",
      status: "active",
      executionCount: 12456,
      lastRun: "1 minute ago",
      efficiency: 98
    },
    {
      id: "4",
      name: "Predictive Maintenance Scheduler",
      description: "Analyzes equipment data to predict maintenance needs and automatically schedule interventions",
      status: "active",
      executionCount: 89,
      lastRun: "1 day ago",
      efficiency: 91
    }
  ];

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([
        ...chatMessages,
        { role: "user", content: chatInput, timestamp: new Date().toISOString() }
      ]);
      
      // Simulate AI response
      setTimeout(() => {
        setChatMessages(prev => [
          ...prev,
          { 
            role: "ai", 
            content: "I'm analyzing your request. Based on the current data patterns, I can provide insights on performance trends, resource optimization, and predictive analytics. Would you like me to focus on any specific area?",
            timestamp: new Date().toISOString()
          }
        ]);
      }, 1000);
      
      setChatInput("");
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "text-[var(--tassir-error)]";
      case "medium":
        return "text-[var(--tassir-warning)]";
      case "low":
        return "text-[var(--tassir-info)]";
      default:
        return "text-[var(--tassir-text-secondary)]";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-[var(--tassir-error)] text-white";
      case "high":
        return "bg-[var(--tassir-warning)] text-white";
      case "medium":
        return "bg-[var(--tassir-info)] text-white";
      case "low":
        return "bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]";
      default:
        return "bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-[var(--tassir-warning)]" />;
      case "success":
        return <CheckCircle className="w-5 h-5 text-[var(--tassir-success)]" />;
      case "info":
        return <Lightbulb className="w-5 h-5 text-[var(--tassir-info)]" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--tassir-purple)] to-[#6B21A8] flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[var(--tassir-navy)] mb-1">AI Intelligence Hub</h1>
              <p className="text-[var(--tassir-text-secondary)] text-sm">
                Advanced AI-powered insights, predictions, and automation
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="glass-panel px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <Settings className="w-4 h-4 text-[var(--tassir-purple)]" />
            <span className="text-sm text-[var(--tassir-text-primary)]">Configure AI</span>
          </button>
          <button className="bg-[var(--tassir-purple)] text-white px-4 py-2 rounded-lg hover:bg-[#5B00D9] transition-all duration-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Train Models</span>
          </button>
        </div>
      </div>

      {/* AI Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5 border-l-4 border-l-[var(--tassir-purple)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">AI Insights Generated</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">2,847</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <TrendingUp className="w-3 h-3" />
                <span>+23% this week</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-[var(--tassir-purple)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5 border-l-4 border-l-[var(--tassir-purple)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Prediction Accuracy</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">94.2%</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <TrendingUp className="w-3 h-3" />
                <span>+2.1% improvement</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center">
              <Target className="w-5 h-5 text-[var(--tassir-purple)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5 border-l-4 border-l-[var(--tassir-purple)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Automated Tasks</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">15,892</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-success)]">
                <Zap className="w-3 h-3" />
                <span>96% efficiency</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[var(--tassir-purple)]" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5 border-l-4 border-l-[var(--tassir-purple)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Active AI Models</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">24</div>
              <div className="flex items-center gap-1 text-xs text-[var(--tassir-info)]">
                <Activity className="w-3 h-3" />
                <span>All operational</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[var(--tassir-purple)]" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Tab Navigation */}
      <GlassCard className="p-1">
        <div className="flex gap-1">
          <button
            onClick={() => setSelectedTab("insights")}
            className={`flex-1 px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedTab === "insights"
                ? "bg-[var(--tassir-purple)] text-white shadow-lg"
                : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span className="text-sm font-medium">AI Insights</span>
          </button>
          <button
            onClick={() => setSelectedTab("chat")}
            className={`flex-1 px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedTab === "chat"
                ? "bg-[var(--tassir-purple)] text-white shadow-lg"
                : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm font-medium">AI Assistant</span>
          </button>
          <button
            onClick={() => setSelectedTab("predictions")}
            className={`flex-1 px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedTab === "predictions"
                ? "bg-[var(--tassir-purple)] text-white shadow-lg"
                : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Predictions</span>
          </button>
          <button
            onClick={() => setSelectedTab("automation")}
            className={`flex-1 px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedTab === "automation"
                ? "bg-[var(--tassir-purple)] text-white shadow-lg"
                : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
            }`}
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Automation</span>
          </button>
          <button
            onClick={() => setSelectedTab("analytics")}
            className={`flex-1 px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              selectedTab === "analytics"
                ? "bg-[var(--tassir-purple)] text-white shadow-lg"
                : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">AI Analytics</span>
          </button>
        </div>
      </GlassCard>

      {/* Tab Content */}
      {selectedTab === "insights" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Insights */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--tassir-navy)]">Recent AI Insights</h3>
              <button className="text-sm text-[var(--tassir-purple)] hover:underline flex items-center gap-1">
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            {insights.map((insight) => (
              <GlassCard key={insight.id} className="p-5 hover:shadow-lg transition-all duration-200 border-l-4 border-l-[var(--tassir-purple)]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-5 h-5 text-[var(--tassir-purple)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-[var(--tassir-navy)] text-base">{insight.title}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded ${getImpactColor(insight.impact)} bg-current/10`}>
                          {insight.impact}
                        </span>
                      </div>
                      <p className="text-[var(--tassir-text-secondary)] text-sm mb-3">
                        {insight.description}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="text-xs text-[var(--tassir-text-muted)]">Confidence:</div>
                          <div className="flex items-center gap-1">
                            <div className="w-16 h-1.5 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[var(--tassir-purple)] rounded-full"
                                style={{ width: `${insight.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-[var(--tassir-purple)]">{insight.confidence}%</span>
                          </div>
                        </div>
                        <div className="text-xs text-[var(--tassir-text-muted)]">{insight.category}</div>
                        <div className="text-xs text-[var(--tassir-text-muted)] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {insight.timestamp}
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="text-[var(--tassir-purple)] hover:bg-[var(--tassir-purple)]/10 p-2 rounded-lg transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Recommendations Sidebar */}
          <div className="space-y-4">
            <h3 className="text-[var(--tassir-navy)]">AI Recommendations</h3>
            
            {recommendations.map((rec) => (
              <GlassCard key={rec.id} className="p-4 hover:shadow-lg transition-all duration-200">
                <div className="flex items-start gap-2 mb-2">
                  <span className={`text-xs px-2 py-1 rounded font-medium ${getPriorityColor(rec.priority)}`}>
                    {rec.priority}
                  </span>
                  {rec.actionable && (
                    <span className="text-xs px-2 py-1 rounded bg-[var(--tassir-success)]/10 text-[var(--tassir-success)]">
                      Actionable
                    </span>
                  )}
                </div>
                <h4 className="text-[var(--tassir-navy)] text-sm font-medium mb-2">{rec.title}</h4>
                <p className="text-[var(--tassir-text-secondary)] text-xs mb-3">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-[var(--tassir-purple)] font-medium">{rec.estimatedImpact}</div>
                  <button className="text-xs text-[var(--tassir-purple)] hover:underline flex items-center gap-1">
                    Implement
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {selectedTab === "chat" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <GlassCard className="p-6 h-[600px] flex flex-col">
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--tassir-glass-border)]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--tassir-purple)] to-[#6B21A8] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[var(--tassir-navy)] text-base">AI Assistant</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-[var(--tassir-success)] animate-pulse" />
                    <span className="text-xs text-[var(--tassir-text-secondary)]">Online and ready</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-[var(--tassir-navy)] text-white"
                          : "bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 text-[var(--tassir-text-primary)] border border-[var(--tassir-purple)]/20"
                      }`}
                    >
                      <div className="text-sm">{message.content}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[var(--tassir-glass-border)]">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask AI anything about your data..."
                    className="flex-1 px-4 py-3 bg-white border border-[var(--tassir-glass-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--tassir-purple)]/20 focus:border-[var(--tassir-purple)]"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-6 py-3 bg-[var(--tassir-purple)] text-white rounded-lg hover:bg-[#5B00D9] transition-colors flex items-center gap-2"
                  >
                    <span>Send</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Chat Suggestions */}
          <div className="space-y-4">
            <h3 className="text-[var(--tassir-navy)]">Suggested Questions</h3>
            
            <GlassCard className="p-4 hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-l-[var(--tassir-purple)]">
              <div className="flex items-start gap-3">
                <Search className="w-5 h-5 text-[var(--tassir-purple)] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[var(--tassir-navy)] text-sm font-medium mb-1">
                    Analyze recent performance trends
                  </h4>
                  <p className="text-[var(--tassir-text-secondary)] text-xs">
                    Get insights on key metrics and performance indicators
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-4 hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-l-[var(--tassir-purple)]">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-[var(--tassir-purple)] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[var(--tassir-navy)] text-sm font-medium mb-1">
                    Predict next quarter outcomes
                  </h4>
                  <p className="text-[var(--tassir-text-secondary)] text-xs">
                    Generate forecasts based on historical data
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-4 hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-l-[var(--tassir-purple)]">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[var(--tassir-purple)] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[var(--tassir-navy)] text-sm font-medium mb-1">
                    Review security recommendations
                  </h4>
                  <p className="text-[var(--tassir-text-secondary)] text-xs">
                    AI-powered security analysis and suggestions
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-4 hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-l-[var(--tassir-purple)]">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-[var(--tassir-purple)] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[var(--tassir-navy)] text-sm font-medium mb-1">
                    Optimize resource allocation
                  </h4>
                  <p className="text-[var(--tassir-text-secondary)] text-xs">
                    Find opportunities to improve efficiency
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {selectedTab === "predictions" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[var(--tassir-navy)]">Predictive Analytics & Alerts</h3>
            <button className="text-sm px-4 py-2 bg-[var(--tassir-purple)] text-white rounded-lg hover:bg-[#5B00D9] transition-colors flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Configure Predictions
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {predictiveAlerts.map((alert) => (
              <GlassCard key={alert.id} className="p-6 border-l-4 border-l-[var(--tassir-purple)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center flex-shrink-0">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[var(--tassir-navy)] font-medium mb-2">{alert.title}</h4>
                    <p className="text-[var(--tassir-text-secondary)] text-sm mb-4">
                      {alert.description}
                    </p>
                    <div className="flex items-center gap-6">
                      <div>
                        <div className="text-xs text-[var(--tassir-text-muted)] mb-1">Probability</div>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[var(--tassir-purple)] rounded-full"
                              style={{ width: `${alert.probability}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-[var(--tassir-purple)]">{alert.probability}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[var(--tassir-text-muted)] mb-1">Timeframe</div>
                        <div className="text-sm font-medium text-[var(--tassir-navy)]">{alert.timeframe}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Predictive Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Forecasted Performance</h4>
                <LineChart className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-48 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-[var(--tassir-text-muted)] text-sm">Chart visualization placeholder</div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Risk Assessment</h4>
                <PieChart className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-48 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-[var(--tassir-text-muted)] text-sm">Chart visualization placeholder</div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {selectedTab === "automation" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[var(--tassir-navy)]">AI-Powered Automation</h3>
            <button className="text-sm px-4 py-2 bg-[var(--tassir-purple)] text-white rounded-lg hover:bg-[#5B00D9] transition-colors flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              Create Automation
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {automationTasks.map((task) => (
              <GlassCard key={task.id} className="p-6 hover:shadow-lg transition-all duration-200 border-l-4 border-l-[var(--tassir-purple)]">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--tassir-purple)]/10 to-[var(--tassir-purple)]/5 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-[var(--tassir-purple)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-[var(--tassir-navy)] font-medium">{task.name}</h4>
                        <span className={`text-xs px-2 py-1 rounded font-medium ${
                          task.status === "active" 
                            ? "bg-[var(--tassir-success)]/10 text-[var(--tassir-success)]"
                            : "bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]"
                        }`}>
                          {task.status}
                        </span>
                      </div>
                      <p className="text-[var(--tassir-text-secondary)] text-sm mb-4">
                        {task.description}
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="text-xs text-[var(--tassir-text-muted)] mb-1">Executions</div>
                          <div className="text-sm font-medium text-[var(--tassir-navy)]">
                            {task.executionCount.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-[var(--tassir-text-muted)] mb-1">Last Run</div>
                          <div className="text-sm font-medium text-[var(--tassir-navy)]">
                            {task.lastRun}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-[var(--tassir-text-muted)] mb-1">Efficiency</div>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[var(--tassir-purple)] rounded-full"
                                style={{ width: `${task.efficiency}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-[var(--tassir-purple)]">{task.efficiency}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50 rounded-lg transition-colors">
                      <Settings className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-[var(--tassir-purple)] hover:bg-[var(--tassir-purple)]/10 rounded-lg transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {selectedTab === "analytics" && (
        <div className="space-y-6">
          <h3 className="text-[var(--tassir-navy)]">AI Performance Analytics</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Model Accuracy Over Time</h4>
                <LineChart className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-center">
                  <div className="text-[var(--tassir-text-muted)] text-sm mb-2">Chart visualization</div>
                  <div className="text-3xl font-semibold text-[var(--tassir-purple)]">94.2%</div>
                  <div className="text-xs text-[var(--tassir-text-muted)]">Average accuracy</div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Insight Categories</h4>
                <PieChart className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-[var(--tassir-text-muted)] text-sm">Chart visualization placeholder</div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Automation Efficiency</h4>
                <BarChart3 className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-[var(--tassir-text-muted)] text-sm">Chart visualization placeholder</div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[var(--tassir-navy)]">Processing Performance</h4>
                <Activity className="w-5 h-5 text-[var(--tassir-purple)]" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-[var(--tassir-purple)]/5 to-transparent rounded-lg">
                <div className="text-[var(--tassir-text-muted)] text-sm">Chart visualization placeholder</div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
}
