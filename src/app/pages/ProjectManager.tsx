import { useState } from "react";
import {
  Folder,
  Calendar,
  Users,
  CheckSquare,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Clock,
  FileText,
  MessageSquare,
  BarChart3,
  Target,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Share2,
  Upload,
  Search,
  ChevronRight,
  ChevronDown,
  Circle,
  CheckCircle2,
  PlayCircle,
  PauseCircle,
  Flag,
  Link,
  Paperclip,
  Send,
  Bell,
  Settings,
  GitBranch,
  Zap,
  Star,
  Layout,
  List,
  Timer
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";

interface Project {
  id: string;
  name: string;
  description: string;
  status: "planning" | "active" | "on-hold" | "completed";
  progress: number;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  priority: "low" | "medium" | "high" | "critical";
  team: string[];
  tasks: number;
  completedTasks: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "critical";
  assignee: string;
  dueDate: string;
  tags: string[];
  dependencies: string[];
  subtasks: number;
  completedSubtasks: number;
  estimatedHours: number;
  actualHours: number;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  workload: number;
  tasksAssigned: number;
  tasksCompleted: number;
  availability: "available" | "busy" | "away";
}

interface Milestone {
  id: string;
  name: string;
  date: string;
  status: "upcoming" | "at-risk" | "completed";
  tasks: number;
  completedTasks: number;
}

interface Risk {
  id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  probability: number;
  impact: string;
  mitigation: string;
  status: "identified" | "analyzing" | "mitigating" | "resolved";
}

export function ProjectManager() {
  const [selectedView, setSelectedView] = useState<"overview" | "tasks" | "timeline" | "team" | "budget" | "risks" | "documents">("overview");
  const [selectedProject, setSelectedProject] = useState<string>("proj-1");
  const [taskView, setTaskView] = useState<"list" | "kanban" | "calendar">("kanban");

  // Mock Data
  const projects: Project[] = [
    {
      id: "proj-1",
      name: "Digital Transformation Initiative",
      description: "Complete overhaul of legacy systems and processes",
      status: "active",
      progress: 67,
      startDate: "2025-01-15",
      endDate: "2025-08-30",
      budget: 2500000,
      spent: 1450000,
      priority: "critical",
      team: ["Alice Johnson", "Bob Smith", "Carol White", "David Brown", "Eve Davis"],
      tasks: 124,
      completedTasks: 83
    },
    {
      id: "proj-2",
      name: "Mobile App Development",
      description: "Native mobile applications for iOS and Android",
      status: "active",
      progress: 45,
      startDate: "2025-02-01",
      endDate: "2025-06-15",
      budget: 850000,
      spent: 320000,
      priority: "high",
      team: ["Frank Miller", "Grace Lee", "Henry Wilson"],
      tasks: 89,
      completedTasks: 40
    },
    {
      id: "proj-3",
      name: "Security Infrastructure Upgrade",
      description: "Enhanced security protocols and infrastructure",
      status: "planning",
      progress: 12,
      startDate: "2025-03-01",
      endDate: "2025-12-31",
      budget: 1200000,
      spent: 45000,
      priority: "critical",
      team: ["Ian Chen", "Julia Martinez"],
      tasks: 56,
      completedTasks: 7
    }
  ];

  const tasks: Task[] = [
    {
      id: "task-1",
      title: "Design System Architecture",
      description: "Create comprehensive system architecture diagrams and documentation",
      status: "in-progress",
      priority: "critical",
      assignee: "Alice Johnson",
      dueDate: "2025-02-10",
      tags: ["architecture", "design", "documentation"],
      dependencies: [],
      subtasks: 5,
      completedSubtasks: 3,
      estimatedHours: 40,
      actualHours: 28
    },
    {
      id: "task-2",
      title: "API Development - Phase 1",
      description: "Develop core API endpoints and authentication",
      status: "in-progress",
      priority: "high",
      assignee: "Bob Smith",
      dueDate: "2025-02-15",
      tags: ["backend", "api", "development"],
      dependencies: ["task-1"],
      subtasks: 8,
      completedSubtasks: 5,
      estimatedHours: 60,
      actualHours: 45
    },
    {
      id: "task-3",
      title: "Database Migration",
      description: "Migrate legacy database to new infrastructure",
      status: "todo",
      priority: "high",
      assignee: "Carol White",
      dueDate: "2025-02-20",
      tags: ["database", "migration", "infrastructure"],
      dependencies: ["task-1"],
      subtasks: 6,
      completedSubtasks: 0,
      estimatedHours: 80,
      actualHours: 0
    },
    {
      id: "task-4",
      title: "UI Component Library",
      description: "Build reusable component library for frontend",
      status: "review",
      priority: "medium",
      assignee: "David Brown",
      dueDate: "2025-02-08",
      tags: ["frontend", "ui", "components"],
      dependencies: [],
      subtasks: 12,
      completedSubtasks: 12,
      estimatedHours: 50,
      actualHours: 52
    },
    {
      id: "task-5",
      title: "Security Audit",
      description: "Comprehensive security audit of all systems",
      status: "todo",
      priority: "critical",
      assignee: "Eve Davis",
      dueDate: "2025-02-25",
      tags: ["security", "audit", "compliance"],
      dependencies: ["task-1", "task-2"],
      subtasks: 10,
      completedSubtasks: 0,
      estimatedHours: 100,
      actualHours: 0
    },
    {
      id: "task-6",
      title: "User Testing Setup",
      description: "Configure testing environment and recruit testers",
      status: "done",
      priority: "medium",
      assignee: "Alice Johnson",
      dueDate: "2025-02-01",
      tags: ["testing", "qa", "users"],
      dependencies: [],
      subtasks: 4,
      completedSubtasks: 4,
      estimatedHours: 20,
      actualHours: 18
    },
    {
      id: "task-7",
      title: "Performance Optimization",
      description: "Optimize application performance and load times",
      status: "in-progress",
      priority: "high",
      assignee: "Bob Smith",
      dueDate: "2025-02-18",
      tags: ["performance", "optimization", "technical"],
      dependencies: ["task-2"],
      subtasks: 7,
      completedSubtasks: 3,
      estimatedHours: 45,
      actualHours: 30
    },
    {
      id: "task-8",
      title: "Documentation Writing",
      description: "Write comprehensive technical and user documentation",
      status: "in-progress",
      priority: "medium",
      assignee: "Carol White",
      dueDate: "2025-02-28",
      tags: ["documentation", "technical-writing"],
      dependencies: ["task-1", "task-2", "task-4"],
      subtasks: 15,
      completedSubtasks: 6,
      estimatedHours: 60,
      actualHours: 35
    }
  ];

  const teamMembers: TeamMember[] = [
    {
      id: "tm-1",
      name: "Alice Johnson",
      role: "Lead Architect",
      avatar: "AJ",
      workload: 85,
      tasksAssigned: 12,
      tasksCompleted: 8,
      availability: "busy"
    },
    {
      id: "tm-2",
      name: "Bob Smith",
      role: "Senior Developer",
      avatar: "BS",
      workload: 92,
      tasksAssigned: 15,
      tasksCompleted: 10,
      availability: "busy"
    },
    {
      id: "tm-3",
      name: "Carol White",
      role: "Database Specialist",
      avatar: "CW",
      workload: 68,
      tasksAssigned: 9,
      tasksCompleted: 6,
      availability: "available"
    },
    {
      id: "tm-4",
      name: "David Brown",
      role: "Frontend Developer",
      avatar: "DB",
      workload: 78,
      tasksAssigned: 11,
      tasksCompleted: 9,
      availability: "available"
    },
    {
      id: "tm-5",
      name: "Eve Davis",
      role: "Security Engineer",
      avatar: "ED",
      workload: 55,
      tasksAssigned: 7,
      tasksCompleted: 4,
      availability: "available"
    }
  ];

  const milestones: Milestone[] = [
    {
      id: "m-1",
      name: "Architecture Design Complete",
      date: "2025-02-15",
      status: "upcoming",
      tasks: 8,
      completedTasks: 6
    },
    {
      id: "m-2",
      name: "Phase 1 Development Complete",
      date: "2025-03-30",
      status: "upcoming",
      tasks: 25,
      completedTasks: 15
    },
    {
      id: "m-3",
      name: "Security Audit Passed",
      date: "2025-05-15",
      status: "upcoming",
      tasks: 12,
      completedTasks: 0
    },
    {
      id: "m-4",
      name: "Beta Release",
      date: "2025-06-30",
      status: "upcoming",
      tasks: 35,
      completedTasks: 5
    }
  ];

  const risks: Risk[] = [
    {
      id: "r-1",
      title: "Resource Shortage",
      description: "Potential shortage of specialized developers for Q2",
      severity: "high",
      probability: 65,
      impact: "3-week delay in Phase 2 development",
      mitigation: "Engaging external contractors, cross-training existing team",
      status: "mitigating"
    },
    {
      id: "r-2",
      title: "Budget Overrun",
      description: "Current spending pace suggests 15% budget overrun",
      severity: "medium",
      probability: 45,
      impact: "$375,000 additional funding required",
      mitigation: "Cost optimization review, scope prioritization",
      status: "analyzing"
    },
    {
      id: "r-3",
      title: "Third-Party API Dependency",
      description: "Critical dependency on external API with limited SLA",
      severity: "critical",
      probability: 30,
      impact: "Potential service disruption, delayed launch",
      mitigation: "Developing fallback solution, negotiating better SLA",
      status: "mitigating"
    },
    {
      id: "r-4",
      title: "Security Compliance Gap",
      description: "New regulations may require additional security measures",
      severity: "high",
      probability: 50,
      impact: "2-week delay, additional $50k in compliance costs",
      mitigation: "Proactive compliance audit, early implementation",
      status: "identified"
    }
  ];

  const currentProject = projects.find(p => p.id === selectedProject) || projects[0];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-[var(--tassir-info)] text-white";
      case "active": return "bg-[var(--tassir-success)] text-white";
      case "on-hold": return "bg-[var(--tassir-warning)] text-white";
      case "completed": return "bg-[var(--tassir-navy)] text-white";
      case "todo": return "bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]";
      case "in-progress": return "bg-[var(--tassir-info)] text-white";
      case "review": return "bg-[var(--tassir-warning)] text-white";
      case "done": return "bg-[var(--tassir-success)] text-white";
      default: return "bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-[var(--tassir-error)]";
      case "high": return "text-[var(--tassir-warning)]";
      case "medium": return "text-[var(--tassir-info)]";
      case "low": return "text-[var(--tassir-text-secondary)]";
      default: return "text-[var(--tassir-text-secondary)]";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-[var(--tassir-error)]";
      case "high": return "bg-[var(--tassir-warning)]";
      case "medium": return "bg-[var(--tassir-info)]";
      case "low": return "bg-[var(--tassir-success)]";
      default: return "bg-[var(--tassir-section)]";
    }
  };

  const viewTabs = [
    { id: "overview", label: "Overview", icon: Layout },
    { id: "tasks", label: "Tasks", icon: CheckSquare },
    { id: "timeline", label: "Timeline", icon: Calendar },
    { id: "team", label: "Team", icon: Users },
    { id: "budget", label: "Budget", icon: DollarSign },
    { id: "risks", label: "Risks", icon: AlertTriangle },
    { id: "documents", label: "Documents", icon: FileText },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center">
              <Folder className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[var(--tassir-navy)] mb-1">Project Manager</h1>
              <p className="text-[var(--tassir-text-secondary)] text-sm">
                Comprehensive project management and collaboration platform
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="glass-panel px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <Filter className="w-4 h-4 text-[var(--tassir-navy)]" />
            <span className="text-sm text-[var(--tassir-text-primary)]">Filter</span>
          </button>
          <button className="glass-panel px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
            <Download className="w-4 h-4 text-[var(--tassir-navy)]" />
            <span className="text-sm text-[var(--tassir-text-primary)]">Export</span>
          </button>
          <button className="bg-[var(--tassir-navy)] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span className="text-sm">New Project</span>
          </button>
        </div>
      </div>

      {/* Project Selector */}
      <GlassCard className="p-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
                selectedProject === project.id
                  ? "bg-[var(--tassir-navy)] text-white"
                  : "bg-white hover:bg-[var(--tassir-section)] text-[var(--tassir-navy)]"
              }`}
            >
              <Folder className="w-4 h-4" />
              <span className="text-sm font-medium">{project.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <GlassCard className="p-5 border-l-4 border-l-[var(--tassir-navy)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Overall Progress</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-2">{currentProject.progress}%</div>
              <div className="w-full h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[var(--tassir-navy)] to-[var(--tassir-purple)] rounded-full transition-all duration-500"
                  style={{ width: `${currentProject.progress}%` }}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Tasks</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">
                {currentProject.completedTasks}/{currentProject.tasks}
              </div>
              <div className="text-xs text-[var(--tassir-success)]">
                {Math.round((currentProject.completedTasks / currentProject.tasks) * 100)}% completed
              </div>
            </div>
            <CheckSquare className="w-8 h-8 text-[var(--tassir-success)] opacity-50" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Budget</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">
                ${(currentProject.spent / 1000000).toFixed(1)}M
              </div>
              <div className="text-xs text-[var(--tassir-text-secondary)]">
                of ${(currentProject.budget / 1000000).toFixed(1)}M
              </div>
            </div>
            <DollarSign className="w-8 h-8 text-[var(--tassir-orange)] opacity-50" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Team Size</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">
                {currentProject.team.length}
              </div>
              <div className="text-xs text-[var(--tassir-text-secondary)]">
                Active members
              </div>
            </div>
            <Users className="w-8 h-8 text-[var(--tassir-purple)] opacity-50" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[var(--tassir-text-secondary)] text-sm mb-1">Timeline</div>
              <div className="text-2xl font-semibold text-[var(--tassir-navy)] mb-1">
                {Math.round((new Date(currentProject.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
              </div>
              <div className="text-xs text-[var(--tassir-text-secondary)]">
                Days remaining
              </div>
            </div>
            <Calendar className="w-8 h-8 text-[var(--tassir-info)] opacity-50" />
          </div>
        </GlassCard>
      </div>

      {/* View Navigation */}
      <GlassCard className="p-1">
        <div className="grid grid-cols-4 lg:grid-cols-7 gap-1">
          {viewTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedView(tab.id as any)}
                className={`px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                  selectedView === tab.id
                    ? "bg-[var(--tassir-navy)] text-white shadow-lg"
                    : "text-[var(--tassir-text-secondary)] hover:text-[var(--tassir-navy)] hover:bg-white/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden lg:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Overview View */}
      {selectedView === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Project Details */}
            <div className="lg:col-span-2 space-y-6">
              <GlassCard className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-[var(--tassir-navy)] mb-2">{currentProject.name}</h3>
                    <p className="text-[var(--tassir-text-secondary)] text-sm mb-4">
                      {currentProject.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(currentProject.status)}`}>
                        {currentProject.status.replace("-", " ").toUpperCase()}
                      </span>
                      <span className={`text-xs px-3 py-1 rounded-full ${getPriorityColor(currentProject.priority)} bg-current/10`}>
                        {currentProject.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-[var(--tassir-text-secondary)]" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="glass-section p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                      <span className="text-xs text-[var(--tassir-text-secondary)]">Start Date</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--tassir-navy)]">
                      {new Date(currentProject.startDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="glass-section p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Flag className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                      <span className="text-xs text-[var(--tassir-text-secondary)]">End Date</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--tassir-navy)]">
                      {new Date(currentProject.endDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Recent Activity */}
              <GlassCard className="p-6">
                <h3 className="text-[var(--tassir-navy)] mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { user: "Alice Johnson", action: "completed", item: "Design System Architecture", time: "2 hours ago", icon: CheckCircle2, color: "text-[var(--tassir-success)]" },
                    { user: "Bob Smith", action: "updated", item: "API Development - Phase 1", time: "4 hours ago", icon: Edit, color: "text-[var(--tassir-info)]" },
                    { user: "Carol White", action: "commented on", item: "Database Migration", time: "6 hours ago", icon: MessageSquare, color: "text-[var(--tassir-orange)]" },
                    { user: "David Brown", action: "uploaded document to", item: "UI Component Library", time: "8 hours ago", icon: Upload, color: "text-[var(--tassir-purple)]" },
                  ].map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                      <div key={index} className="flex items-start gap-3 pb-4 border-b border-[var(--tassir-glass-border)] last:border-0 last:pb-0">
                        <div className={`w-8 h-8 rounded-full bg-current/10 flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[var(--tassir-text-primary)]">
                            <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                            <span className="font-medium">{activity.item}</span>
                          </p>
                          <p className="text-xs text-[var(--tassir-text-muted)] mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Milestones */}
              <GlassCard className="p-6">
                <h3 className="text-[var(--tassir-navy)] mb-4">Upcoming Milestones</h3>
                <div className="space-y-3">
                  {milestones.slice(0, 3).map((milestone) => (
                    <div key={milestone.id} className="p-3 bg-white rounded-lg border border-[var(--tassir-glass-border)]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-[var(--tassir-navy)]">{milestone.name}</span>
                        <Flag className="w-4 h-4 text-[var(--tassir-orange)]" />
                      </div>
                      <div className="text-xs text-[var(--tassir-text-secondary)] mb-2">
                        {new Date(milestone.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[var(--tassir-orange)] rounded-full"
                            style={{ width: `${(milestone.completedTasks / milestone.tasks) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-[var(--tassir-text-muted)]">
                          {milestone.completedTasks}/{milestone.tasks}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Team */}
              <GlassCard className="p-6">
                <h3 className="text-[var(--tassir-navy)] mb-4">Team Members</h3>
                <div className="space-y-3">
                  {teamMembers.slice(0, 5).map((member) => (
                    <div key={member.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center text-white text-sm font-medium">
                        {member.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[var(--tassir-navy)]">{member.name}</div>
                        <div className="text-xs text-[var(--tassir-text-secondary)]">{member.role}</div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        member.availability === "available" ? "bg-[var(--tassir-success)]" :
                        member.availability === "busy" ? "bg-[var(--tassir-warning)]" :
                        "bg-[var(--tassir-text-muted)]"
                      }`} />
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Quick Stats */}
              <GlassCard className="p-6">
                <h3 className="text-[var(--tassir-navy)] mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--tassir-text-secondary)]">On Track</span>
                    <span className="text-sm font-medium text-[var(--tassir-success)]">78%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--tassir-text-secondary)]">At Risk</span>
                    <span className="text-sm font-medium text-[var(--tassir-warning)]">15%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--tassir-text-secondary)]">Blocked</span>
                    <span className="text-sm font-medium text-[var(--tassir-error)]">7%</span>
                  </div>
                  <div className="h-px bg-[var(--tassir-glass-border)] my-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--tassir-text-secondary)]">Avg Task Duration</span>
                    <span className="text-sm font-medium text-[var(--tassir-navy)]">3.2 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--tassir-text-secondary)]">Team Velocity</span>
                    <span className="text-sm font-medium text-[var(--tassir-navy)]">24 pts/week</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      )}

      {/* Tasks View */}
      {selectedView === "tasks" && (
        <div className="space-y-6">
          {/* Task View Selector */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTaskView("list")}
                className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  taskView === "list" ? "bg-[var(--tassir-navy)] text-white" : "glass-panel text-[var(--tassir-navy)]"
                }`}
              >
                <List className="w-4 h-4" />
                <span className="text-sm">List</span>
              </button>
              <button
                onClick={() => setTaskView("kanban")}
                className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  taskView === "kanban" ? "bg-[var(--tassir-navy)] text-white" : "glass-panel text-[var(--tassir-navy)]"
                }`}
              >
                <Layout className="w-4 h-4" />
                <span className="text-sm">Kanban</span>
              </button>
              <button
                onClick={() => setTaskView("calendar")}
                className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  taskView === "calendar" ? "bg-[var(--tassir-navy)] text-white" : "glass-panel text-[var(--tassir-navy)]"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Calendar</span>
              </button>
            </div>
            <button className="bg-[var(--tassir-navy)] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span className="text-sm">New Task</span>
            </button>
          </div>

          {/* Kanban View */}
          {taskView === "kanban" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {["todo", "in-progress", "review", "done"].map((status) => (
                <GlassCard key={status} className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-[var(--tassir-navy)] uppercase">
                      {status.replace("-", " ")}
                    </h3>
                    <span className="text-xs px-2 py-1 rounded bg-[var(--tassir-section)] text-[var(--tassir-navy)]">
                      {tasks.filter(t => t.status === status).length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {tasks.filter(t => t.status === status).map((task) => (
                      <div key={task.id} className="glass-card-hover p-4 cursor-pointer">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-sm font-medium text-[var(--tassir-navy)] flex-1">
                            {task.title}
                          </h4>
                          <span className={`${getPriorityColor(task.priority)}`}>
                            <Flag className="w-4 h-4" />
                          </span>
                        </div>
                        <p className="text-xs text-[var(--tassir-text-secondary)] mb-3 line-clamp-2">
                          {task.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {task.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-xs px-2 py-0.5 rounded bg-[var(--tassir-section)] text-[var(--tassir-text-secondary)]">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center text-white text-xs font-medium">
                              {task.assignee.split(" ").map(n => n[0]).join("")}
                            </div>
                            <span className="text-xs text-[var(--tassir-text-muted)]">
                              {task.completedSubtasks}/{task.subtasks}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-[var(--tassir-text-muted)]">
                            <Clock className="w-3 h-3" />
                            {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* List View */}
          {taskView === "list" && (
            <GlassCard className="p-6">
              <div className="space-y-2">
                {tasks.map((task) => (
                  <div key={task.id} className="glass-card-hover p-4 rounded-lg flex items-center gap-4 cursor-pointer">
                    <input type="checkbox" checked={task.status === "done"} className="w-4 h-4" readOnly />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-[var(--tassir-navy)]">{task.title}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(task.status)}`}>
                          {task.status}
                        </span>
                        <span className={`${getPriorityColor(task.priority)}`}>
                          <Flag className="w-3 h-3" />
                        </span>
                      </div>
                      <p className="text-xs text-[var(--tassir-text-secondary)]">{task.description}</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[var(--tassir-text-secondary)]">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {task.assignee.split(" ")[0]}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckSquare className="w-3 h-3" />
                        {task.completedSubtasks}/{task.subtasks}
                      </div>
                    </div>
                    <button className="p-2 hover:bg-[var(--tassir-section)] rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                    </button>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Calendar View */}
          {taskView === "calendar" && (
            <GlassCard className="p-6">
              <div className="mb-6">
                <h3 className="text-[var(--tassir-navy)] mb-4">February 2025</h3>
                <div className="grid grid-cols-7 gap-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="text-center text-xs font-medium text-[var(--tassir-text-secondary)] py-2">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 2;
                    const isCurrentMonth = day > 0 && day <= 28;
                    const tasksForDay = tasks.filter(t => {
                      const taskDate = new Date(t.dueDate);
                      return taskDate.getDate() === day && taskDate.getMonth() === 1;
                    });
                    
                    return (
                      <div
                        key={i}
                        className={`aspect-square p-2 rounded-lg ${
                          isCurrentMonth ? "glass-card-hover cursor-pointer" : "bg-transparent"
                        }`}
                      >
                        {isCurrentMonth && (
                          <>
                            <div className="text-xs font-medium text-[var(--tassir-navy)] mb-1">{day}</div>
                            <div className="space-y-1">
                              {tasksForDay.slice(0, 2).map((task) => (
                                <div
                                  key={task.id}
                                  className={`text-xs px-1 py-0.5 rounded truncate ${getStatusColor(task.status)}`}
                                  title={task.title}
                                >
                                  {task.title}
                                </div>
                              ))}
                              {tasksForDay.length > 2 && (
                                <div className="text-xs text-[var(--tassir-text-muted)]">
                                  +{tasksForDay.length - 2} more
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {/* Timeline View */}
      {selectedView === "timeline" && (
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Project Gantt Chart</h3>
            <div className="overflow-x-auto">
              <div className="min-w-[1200px]">
                {/* Timeline header */}
                <div className="flex border-b border-[var(--tassir-glass-border)] pb-2 mb-4">
                  <div className="w-64 text-xs font-medium text-[var(--tassir-text-secondary)]">Task</div>
                  <div className="flex-1 grid grid-cols-12 gap-1">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                      <div key={month} className="text-xs font-medium text-center text-[var(--tassir-text-secondary)]">
                        {month}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Timeline bars */}
                <div className="space-y-3">
                  {tasks.map((task, index) => (
                    <div key={task.id} className="flex items-center">
                      <div className="w-64 pr-4">
                        <div className="text-sm font-medium text-[var(--tassir-navy)]">{task.title}</div>
                        <div className="text-xs text-[var(--tassir-text-secondary)]">{task.assignee}</div>
                      </div>
                      <div className="flex-1 grid grid-cols-12 gap-1 relative">
                        <div
                          className={`absolute h-8 rounded-lg ${getStatusColor(task.status)} flex items-center px-2 text-xs font-medium`}
                          style={{
                            left: `${((index * 2) % 12) * 8.33}%`,
                            width: `${((task.estimatedHours / 10) * 8.33)}%`
                          }}
                        >
                          {task.completedSubtasks}/{task.subtasks}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Milestones Timeline */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Key Milestones</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[var(--tassir-glass-border)]" />
              <div className="space-y-6">
                {milestones.map((milestone) => (
                  <div key={milestone.id} className="flex gap-4">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full ${
                        milestone.status === "completed" ? "bg-[var(--tassir-success)]" :
                        milestone.status === "at-risk" ? "bg-[var(--tassir-warning)]" :
                        "bg-[var(--tassir-info)]"
                      } flex items-center justify-center text-white`}>
                        <Flag className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="glass-card p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-[var(--tassir-navy)]">{milestone.name}</h4>
                          <span className="text-xs text-[var(--tassir-text-secondary)]">
                            {new Date(milestone.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1 h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[var(--tassir-orange)] rounded-full"
                              style={{ width: `${(milestone.completedTasks / milestone.tasks) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-[var(--tassir-text-muted)]">
                            {milestone.completedTasks}/{milestone.tasks} tasks
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Team View */}
      {selectedView === "team" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <GlassCard key={member.id} className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center text-white text-xl font-medium">
                    {member.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[var(--tassir-navy)] font-medium mb-1">{member.name}</h4>
                    <p className="text-sm text-[var(--tassir-text-secondary)] mb-2">{member.role}</p>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        member.availability === "available" ? "bg-[var(--tassir-success)]" :
                        member.availability === "busy" ? "bg-[var(--tassir-warning)]" :
                        "bg-[var(--tassir-text-muted)]"
                      }`} />
                      <span className="text-xs text-[var(--tassir-text-secondary)] capitalize">
                        {member.availability}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[var(--tassir-text-secondary)]">Workload</span>
                      <span className="text-xs font-medium text-[var(--tassir-navy)]">{member.workload}%</span>
                    </div>
                    <div className="h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          member.workload > 85 ? "bg-[var(--tassir-error)]" :
                          member.workload > 70 ? "bg-[var(--tassir-warning)]" :
                          "bg-[var(--tassir-success)]"
                        }`}
                        style={{ width: `${member.workload}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-section p-3 rounded-lg">
                      <div className="text-xs text-[var(--tassir-text-secondary)] mb-1">Assigned</div>
                      <div className="text-xl font-semibold text-[var(--tassir-navy)]">{member.tasksAssigned}</div>
                    </div>
                    <div className="glass-section p-3 rounded-lg">
                      <div className="text-xs text-[var(--tassir-text-secondary)] mb-1">Completed</div>
                      <div className="text-xl font-semibold text-[var(--tassir-success)]">{member.tasksCompleted}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 text-xs bg-[var(--tassir-navy)] text-white rounded-lg hover:bg-opacity-90 transition-colors">
                      View Tasks
                    </button>
                    <button className="px-3 py-2 text-xs glass-panel rounded-lg hover:shadow-lg transition-all">
                      <MessageSquare className="w-4 h-4 text-[var(--tassir-navy)]" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Team Performance */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Team Performance Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="glass-section p-4 rounded-lg">
                <div className="text-sm text-[var(--tassir-text-secondary)] mb-2">Average Velocity</div>
                <div className="text-2xl font-semibold text-[var(--tassir-navy)]">24</div>
                <div className="text-xs text-[var(--tassir-success)] mt-1">+12% from last sprint</div>
              </div>
              <div className="glass-section p-4 rounded-lg">
                <div className="text-sm text-[var(--tassir-text-secondary)] mb-2">Tasks Completed</div>
                <div className="text-2xl font-semibold text-[var(--tassir-navy)]">156</div>
                <div className="text-xs text-[var(--tassir-success)] mt-1">This month</div>
              </div>
              <div className="glass-section p-4 rounded-lg">
                <div className="text-sm text-[var(--tassir-text-secondary)] mb-2">Avg Response Time</div>
                <div className="text-2xl font-semibold text-[var(--tassir-navy)]">2.4h</div>
                <div className="text-xs text-[var(--tassir-success)] mt-1">-15% improvement</div>
              </div>
              <div className="glass-section p-4 rounded-lg">
                <div className="text-sm text-[var(--tassir-text-secondary)] mb-2">Team Satisfaction</div>
                <div className="text-2xl font-semibold text-[var(--tassir-navy)]">4.7/5</div>
                <div className="text-xs text-[var(--tassir-info)] mt-1">Based on surveys</div>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Budget View */}
      {selectedView === "budget" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GlassCard className="p-6">
              <h4 className="text-sm text-[var(--tassir-text-secondary)] mb-2">Total Budget</h4>
              <div className="text-3xl font-semibold text-[var(--tassir-navy)] mb-4">
                ${(currentProject.budget / 1000000).toFixed(2)}M
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--tassir-text-secondary)]">
                <Target className="w-4 h-4" />
                Allocated for project
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-sm text-[var(--tassir-text-secondary)] mb-2">Spent to Date</h4>
              <div className="text-3xl font-semibold text-[var(--tassir-orange)] mb-4">
                ${(currentProject.spent / 1000000).toFixed(2)}M
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="text-[var(--tassir-text-secondary)]">
                  {((currentProject.spent / currentProject.budget) * 100).toFixed(1)}% of budget
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-sm text-[var(--tassir-text-secondary)] mb-2">Remaining</h4>
              <div className="text-3xl font-semibold text-[var(--tassir-success)] mb-4">
                ${((currentProject.budget - currentProject.spent) / 1000000).toFixed(2)}M
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--tassir-text-secondary)]">
                <Clock className="w-4 h-4" />
                Available for use
              </div>
            </GlassCard>
          </div>

          {/* Budget Breakdown */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Budget Allocation</h3>
            <div className="space-y-4">
              {[
                { category: "Personnel", allocated: 1250000, spent: 780000, color: "#0F1D4A" },
                { category: "Infrastructure", allocated: 600000, spent: 420000, color: "#FF8329" },
                { category: "Software & Licenses", allocated: 350000, spent: 150000, color: "#4200A6" },
                { category: "External Services", allocated: 200000, spent: 80000, color: "#3B82F6" },
                { category: "Contingency", allocated: 100000, spent: 20000, color: "#10B981" },
              ].map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-medium text-[var(--tassir-navy)]">{item.category}</span>
                    </div>
                    <div className="text-sm text-[var(--tassir-text-secondary)]">
                      ${(item.spent / 1000).toFixed(0)}k / ${(item.allocated / 1000).toFixed(0)}k
                    </div>
                  </div>
                  <div className="h-3 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(item.spent / item.allocated) * 100}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Budget Forecast */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Spending Forecast</h3>
            <div className="h-64 bg-gradient-to-br from-[var(--tassir-section)] to-transparent rounded-lg flex items-center justify-center">
              <div className="text-[var(--tassir-text-muted)] text-sm">Budget trend chart visualization</div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Risks View */}
      {selectedView === "risks" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {risks.map((risk) => (
              <GlassCard key={risk.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg ${getSeverityColor(risk.severity)} flex items-center justify-center flex-shrink-0`}>
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-[var(--tassir-navy)] font-medium mb-1">{risk.title}</h4>
                        <p className="text-sm text-[var(--tassir-text-secondary)] mb-3">{risk.description}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(risk.status)}`}>
                        {risk.status.replace("-", " ")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="glass-section p-3 rounded-lg">
                        <div className="text-xs text-[var(--tassir-text-secondary)] mb-1">Severity</div>
                        <div className={`text-sm font-medium ${getPriorityColor(risk.severity)}`}>
                          {risk.severity.toUpperCase()}
                        </div>
                      </div>
                      <div className="glass-section p-3 rounded-lg">
                        <div className="text-xs text-[var(--tassir-text-secondary)] mb-1">Probability</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-[var(--tassir-section)] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[var(--tassir-orange)] rounded-full"
                              style={{ width: `${risk.probability}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-[var(--tassir-navy)]">{risk.probability}%</span>
                        </div>
                      </div>
                      <div className="glass-section p-3 rounded-lg">
                        <div className="text-xs text-[var(--tassir-text-secondary)] mb-1">Impact</div>
                        <div className="text-sm font-medium text-[var(--tassir-navy)]">{risk.impact}</div>
                      </div>
                    </div>

                    <div className="bg-[var(--tassir-section)] p-4 rounded-lg">
                      <div className="text-xs font-medium text-[var(--tassir-text-secondary)] mb-2">Mitigation Strategy</div>
                      <div className="text-sm text-[var(--tassir-navy)]">{risk.mitigation}</div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Risk Matrix */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-6">Risk Matrix</h3>
            <div className="aspect-square max-w-2xl mx-auto bg-gradient-to-br from-[var(--tassir-section)] to-transparent rounded-lg p-8">
              <div className="grid grid-cols-5 gap-2 h-full">
                {Array.from({ length: 25 }, (_, i) => {
                  const severity = Math.floor(i / 5);
                  const probability = i % 5;
                  const riskLevel = severity + probability;
                  
                  return (
                    <div
                      key={i}
                      className={`rounded-lg flex items-center justify-center text-xs font-medium text-white ${
                        riskLevel < 3 ? "bg-[var(--tassir-success)]" :
                        riskLevel < 6 ? "bg-[var(--tassir-info)]" :
                        riskLevel < 8 ? "bg-[var(--tassir-warning)]" :
                        "bg-[var(--tassir-error)]"
                      }`}
                    >
                      {severity},{probability}
                    </div>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Documents View */}
      {selectedView === "documents" && (
        <div className="space-y-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[var(--tassir-navy)]">Project Documents</h3>
              <button className="bg-[var(--tassir-navy)] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200 flex items-center gap-2">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Project Charter.pdf", size: "2.4 MB", modified: "2 days ago", type: "pdf", icon: FileText },
                { name: "Architecture Diagram.png", size: "5.8 MB", modified: "5 days ago", type: "image", icon: FileText },
                { name: "Requirements.docx", size: "1.2 MB", modified: "1 week ago", type: "doc", icon: FileText },
                { name: "Budget Spreadsheet.xlsx", size: "856 KB", modified: "3 days ago", type: "excel", icon: FileText },
                { name: "Meeting Notes.md", size: "48 KB", modified: "Yesterday", type: "text", icon: FileText },
                { name: "Test Cases.pdf", size: "3.1 MB", modified: "4 days ago", type: "pdf", icon: FileText },
              ].map((doc, index) => {
                const Icon = doc.icon;
                return (
                  <div key={index} className="glass-card-hover p-4 rounded-lg cursor-pointer">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--tassir-navy)]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--tassir-navy)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-[var(--tassir-navy)] truncate mb-1">{doc.name}</h4>
                        <p className="text-xs text-[var(--tassir-text-secondary)]">{doc.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[var(--tassir-text-muted)]">{doc.modified}</span>
                      <div className="flex items-center gap-1">
                        <button className="p-1 hover:bg-[var(--tassir-section)] rounded transition-colors">
                          <Eye className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                        </button>
                        <button className="p-1 hover:bg-[var(--tassir-section)] rounded transition-colors">
                          <Download className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                        </button>
                        <button className="p-1 hover:bg-[var(--tassir-section)] rounded transition-colors">
                          <Share2 className="w-4 h-4 text-[var(--tassir-text-secondary)]" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Recent Activity on Documents */}
          <GlassCard className="p-6">
            <h3 className="text-[var(--tassir-navy)] mb-4">Recent Document Activity</h3>
            <div className="space-y-3">
              {[
                { user: "Alice Johnson", action: "uploaded", doc: "Architecture Diagram.png", time: "2 hours ago" },
                { user: "Bob Smith", action: "commented on", doc: "Requirements.docx", time: "5 hours ago" },
                { user: "Carol White", action: "updated", doc: "Budget Spreadsheet.xlsx", time: "1 day ago" },
                { user: "David Brown", action: "shared", doc: "Test Cases.pdf", time: "2 days ago" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-3 pb-3 border-b border-[var(--tassir-glass-border)] last:border-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--tassir-navy)] to-[var(--tassir-purple)] flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                    {activity.user.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[var(--tassir-text-primary)]">
                      <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                      <span className="font-medium">{activity.doc}</span>
                    </p>
                    <p className="text-xs text-[var(--tassir-text-muted)]">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
