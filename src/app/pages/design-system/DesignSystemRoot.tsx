import { Outlet, Link, useLocation } from "react-router";
import { 
  Sparkles, Box, FileText, Navigation, Table, BarChart3, 
  Bot, MessageSquare, Calendar, Edit, Lock, Bell, 
  Building2, Layout, BookOpen, Menu, X, Moon, Sun, Presentation, ArrowLeft
} from "lucide-react";
import { useState } from "react";

export default function DesignSystemRoot() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const categories = [
    { name: "Home", path: "/design-system", icon: Sparkles },
    { name: "Brand Guidelines", path: "/design-system/brand-guidelines", icon: BookOpen },
    { name: "Foundation", path: "/design-system/foundation", icon: Box },
    { name: "Forms", path: "/design-system/forms", icon: FileText },
    { name: "Navigation", path: "/design-system/navigation", icon: Navigation },
    { name: "Data Display", path: "/design-system/data-display", icon: Table },
    { name: "Charts", path: "/design-system/charts", icon: BarChart3 },
    { name: "AI Components", path: "/design-system/ai-components", icon: Bot },
    { name: "Communication", path: "/design-system/communication", icon: MessageSquare },
    { name: "Scheduling", path: "/design-system/scheduling", icon: Calendar },
    { name: "Editors", path: "/design-system/editors", icon: Edit },
    { name: "Auth", path: "/design-system/auth", icon: Lock },
    { name: "Notifications", path: "/design-system/notifications", icon: Bell },
    { name: "Enterprise", path: "/design-system/enterprise", icon: Building2 },
    { name: "Landing Pages", path: "/design-system/landing", icon: Layout },
    { name: "Templates", path: "/design-system/templates", icon: Presentation },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--tassir-background)' }}>
      {/* Header */}
      <header 
        className="sticky top-0 z-50 tassir-glass-strong"
        style={{ 
          borderBottom: '1px solid var(--tassir-glass-border)',
          backdropFilter: 'blur(12px)'
        }}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/50 transition-colors"
              style={{ color: 'var(--tassir-navy)' }}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/design-system" className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--tassir-navy)' }}
              >
                <Sparkles size={24} color="white" />
              </div>
              <div>
                <h1 
                  className="text-xl font-bold m-0"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  Tassir
                </h1>
                <p className="text-xs m-0" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Enterprise Design System
                </p>
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/50 transition-colors text-sm"
              style={{ color: 'var(--tassir-navy)' }}
            >
              <ArrowLeft size={16} />
              Back to App
            </Link>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-white/50 transition-colors"
              style={{ color: 'var(--tassir-navy)' }}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <span className="tassir-ai-badge">
              AI-Powered
            </span>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside 
            className="w-64 h-[calc(100vh-73px)] sticky top-[73px] overflow-y-auto tassir-glass"
            style={{ 
              borderRight: '1px solid var(--tassir-glass-border)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <nav className="p-4 space-y-1">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = location.pathname === category.path;
                
                return (
                  <Link
                    key={category.path}
                    to={category.path}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
                    style={{
                      background: isActive ? 'var(--tassir-navy)' : 'transparent',
                      color: isActive ? 'white' : 'var(--tassir-text-primary)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'var(--tassir-glass-bg-strong)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    <Icon size={18} />
                    <span className="text-sm">{category.name}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}