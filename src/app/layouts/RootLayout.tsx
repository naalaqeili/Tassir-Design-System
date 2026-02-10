import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  TrendingUp, 
  GitBranch, 
  FileText, 
  ClipboardList, 
  Settings, 
  Crown, 
  MousePointer, 
  Palette,
  User,
  LogOut,
  Sparkles,
  Package,
  Shield,
  Users,
  Activity,
  ScrollText,
  Brain,
  BarChart3,
  Folder,
  BookOpen
} from "lucide-react";
import { ChatAgent } from "../components/ChatAgent";
import { QuickActions } from "../components/QuickActions";
import { Modal } from "../components/Modal";
import { Sidebar } from "../components/Sidebar";
import { DrillDownPanel } from "../components/DrillDownPanel";
import { GlassCard } from "../components/GlassCard";
import { GlassInput, GlassTextarea } from "../components/GlassInput";
import { ThemeToggle } from "../components/ThemeToggle";
import logoImage from "figma:asset/cc353088e524d0606e03e15674b95bdbc7d52e7b.png";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/analytics", label: "Analytics", icon: TrendingUp },
  { path: "/executive", label: "Executive", icon: Crown },
  { path: "/ai", label: "AI Hub", icon: Brain },
  { path: "/charts", label: "Charts", icon: BarChart3 },
  { path: "/projects", label: "Projects", icon: Folder },
  { path: "/workflows", label: "Workflows", icon: GitBranch },
  { path: "/reports", label: "Reports", icon: FileText },
  { path: "/components", label: "Components", icon: Package },
  { path: "/design-system", label: "Design System", icon: BookOpen },
  { path: "/configuration", label: "Settings", icon: Settings },
];

export function RootLayout() {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDrillDownOpen, setIsDrillDownOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', content: '' });

  const handleQuickAction = (actionId: string) => {
    const actionMap: Record<string, { title: string; content: string }> = {
      'new-report': {
        title: 'Create New Report',
        content: 'Select report type and configure parameters for your new report.',
      },
      'add-user': {
        title: 'Add New User',
        content: 'Enter user details and assign role permissions.',
      },
      'create-workflow': {
        title: 'Create Workflow',
        content: 'Design a new workflow with automated steps and approval chains.',
      },
      'schedule-meeting': {
        title: 'Schedule Meeting',
        content: 'Book a meeting room and invite participants.',
      },
      'import-data': {
        title: 'Import Data',
        content: 'Upload CSV, Excel, or JSON files to import data into the system.',
      },
      'export-data': {
        title: 'Export Data',
        content: 'Select data range and export format for your data export.',
      },
      'database': {
        title: 'Database Management',
        content: 'Manage database connections, queries, and maintenance tasks.',
      },
    };

    const action = actionMap[actionId];
    if (action) {
      setModalContent(action);
      setIsModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--tassir-canvas)]">
      {/* Glass Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Tassir Logo" 
                className="h-10 w-auto object-contain dark:brightness-0 dark:invert"
              />
            </div>

            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      isActive 
                        ? 'accent-bg text-[var(--tassir-navy)] font-medium border-b-2 accent-border' 
                        : 'text-[var(--tassir-text-secondary)] border-b-2 border-transparent hover:bg-[var(--tassir-section)]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <div className="text-right">
                <div className="text-sm text-[var(--tassir-text-primary)] font-medium">
                  System Administrator
                </div>
                <div className="text-xs text-[var(--tassir-text-muted)]">
                  admin@tassir.gov
                </div>
              </div>
              <div className="relative group">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer text-white"
                  style={{ 
                    background: 'linear-gradient(135deg, var(--tassir-navy), var(--tassir-purple))'
                  }}
                >
                  SA
                </div>
                {/* Dropdown Menu */}
                <div className="glass-panel absolute right-0 mt-2 w-48 py-2 rounded-lg shadow-tassir-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link 
                    to="/preferences"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-[var(--tassir-section)] transition-colors text-[var(--tassir-text-primary)]"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-sm">Preferences</span>
                  </Link>
                  <Link 
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-[var(--tassir-section)] transition-colors text-[var(--tassir-text-primary)]"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <Outlet />
      </main>

      {/* Chat Agent */}
      <ChatAgent />

      {/* Quick Actions */}
      <QuickActions onActionClick={handleQuickAction} />

      {/* Demo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalContent.title}
        primaryAction={{
          label: 'Create',
          onClick: () => setIsModalOpen(false),
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setIsModalOpen(false),
        }}
      >
        <div className="space-y-4">
          <p className="text-[var(--tassir-text-secondary)]">
            {modalContent.content}
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block mb-2 text-sm text-[var(--tassir-text-secondary)]">
                Name
              </label>
              <GlassInput
                type="text"
                placeholder="Enter name..."
                className="w-full"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-[var(--tassir-text-secondary)]">
                Description
              </label>
              <GlassTextarea
                placeholder="Enter description..."
                rows={4}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </Modal>

      {/* Demo Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        title="Notifications"
      >
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <GlassCard key={item}>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgba(15,29,74,0.08)]">
                  <Sparkles className="w-4 h-4 text-[var(--tassir-purple)]" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium mb-1 text-[var(--tassir-navy)]">
                    System Update {item}
                  </div>
                  <p className="text-xs text-[var(--tassir-text-muted)]">
                    Your workflow has been updated with new automation rules.
                  </p>
                  <div className="text-xs mt-2 text-[var(--tassir-text-muted)]">
                    2 hours ago
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Sidebar>

      {/* Demo Drill Down Panel */}
      <DrillDownPanel
        isOpen={isDrillDownOpen}
        onClose={() => setIsDrillDownOpen(false)}
        title="Detailed Analytics View"
        breadcrumbs={['Dashboard', 'Analytics', 'Performance Metrics']}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <GlassCard key={item} hover>
                <div className="text-sm mb-2 text-[var(--tassir-text-secondary)]">
                  Metric {item}
                </div>
                <div className="text-2xl font-semibold text-[var(--tassir-navy)]">
                  {Math.floor(Math.random() * 1000)}
                </div>
                <div className="text-xs mt-2 text-[var(--tassir-success)]">
                  ↑ {Math.floor(Math.random() * 20)}% increase
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </DrillDownPanel>
    </div>
  );
}