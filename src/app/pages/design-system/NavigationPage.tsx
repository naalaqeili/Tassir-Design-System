import { Navigation as NavIcon, Home, Users, Settings, FileText, HelpCircle } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function NavigationPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Navigation</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Headers, footers, breadcrumbs, tabs, and pagination components.
        </p>
      </div>

      {/* Breadcrumbs */}
      <ComponentShowcase
        title="Breadcrumbs"
        description="Navigation hierarchy indicators"
        icon={NavIcon}
      >
        <div className="space-y-4">
          <nav className="flex items-center gap-2 text-sm">
            <a href="#" style={{ color: 'var(--tassir-navy)' }} className="hover:underline">Home</a>
            <span style={{ color: 'var(--tassir-text-muted)' }}>/</span>
            <a href="#" style={{ color: 'var(--tassir-navy)' }} className="hover:underline">Products</a>
            <span style={{ color: 'var(--tassir-text-muted)' }}>/</span>
            <span style={{ color: 'var(--tassir-text-secondary)' }}>Details</span>
          </nav>

          <nav className="flex items-center gap-2 text-sm">
            <a href="#" className="flex items-center gap-1 hover:underline" style={{ color: 'var(--tassir-navy)' }}>
              <Home size={14} />
              Dashboard
            </a>
            <span style={{ color: 'var(--tassir-text-muted)' }}>›</span>
            <a href="#" style={{ color: 'var(--tassir-navy)' }} className="hover:underline">Settings</a>
            <span style={{ color: 'var(--tassir-text-muted)' }}>›</span>
            <span style={{ color: 'var(--tassir-text-secondary)' }}>Profile</span>
          </nav>
        </div>
      </ComponentShowcase>

      {/* Tabs */}
      <ComponentShowcase
        title="Tabs"
        description="Tabbed navigation for content organization"
        icon={NavIcon}
      >
        <div className="space-y-6">
          {/* Underline Tabs */}
          <div>
            <div className="flex gap-6 border-b" style={{ borderColor: 'var(--tassir-section)' }}>
              {['Overview', 'Analytics', 'Reports', 'Settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className="px-4 py-3 font-medium transition-all relative"
                  style={{ 
                    color: activeTab === tab.toLowerCase() ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)'
                  }}
                >
                  {tab}
                  {activeTab === tab.toLowerCase() && (
                    <div 
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ background: 'var(--tassir-navy)' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="tassir-card p-6 mt-4">
              <p style={{ color: 'var(--tassir-text-secondary)' }}>
                Content for {activeTab} tab
              </p>
            </div>
          </div>

          {/* Pill Tabs */}
          <div>
            <div className="flex gap-2">
              {['All', 'Active', 'Pending', 'Archived'].map((tab) => (
                <button
                  key={tab}
                  className="px-4 py-2 rounded-lg font-medium transition-all"
                  style={{ 
                    background: tab === 'All' ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                    color: tab === 'All' ? 'white' : 'var(--tassir-text-primary)'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Pagination */}
      <ComponentShowcase
        title="Pagination"
        description="Page navigation controls"
        icon={NavIcon}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button 
              className="px-4 py-2 rounded-lg font-medium tassir-glass transition-all"
              style={{ color: 'var(--tassir-navy)' }}
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className="w-10 h-10 rounded-lg font-medium transition-all"
                  style={{
                    background: currentPage === page ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                    color: currentPage === page ? 'white' : 'var(--tassir-text-primary)'
                  }}
                >
                  {page}
                </button>
              ))}
            </div>

            <button 
              className="px-4 py-2 rounded-lg font-medium tassir-glass transition-all"
              style={{ color: 'var(--tassir-navy)' }}
              onClick={() => setCurrentPage(Math.min(5, currentPage + 1))}
              disabled={currentPage === 5}
            >
              Next
            </button>
          </div>

          <div className="text-center text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            Showing {((currentPage - 1) * 10) + 1} to {currentPage * 10} of 50 results
          </div>
        </div>
      </ComponentShowcase>

      {/* Navigation Menu */}
      <ComponentShowcase
        title="Navigation Menus"
        description="Primary navigation patterns"
        icon={NavIcon}
      >
        <div className="space-y-6">
          {/* Horizontal Menu */}
          <div className="tassir-card p-4">
            <div className="flex items-center gap-6">
              {[
                { icon: Home, label: 'Dashboard' },
                { icon: Users, label: 'Team' },
                { icon: FileText, label: 'Documents' },
                { icon: Settings, label: 'Settings' },
                { icon: HelpCircle, label: 'Help' },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:bg-white/50"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  <item.icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Vertical Menu */}
          <div className="tassir-card p-4 max-w-xs">
            <nav className="space-y-1">
              {[
                { icon: Home, label: 'Dashboard', active: true },
                { icon: Users, label: 'Team Members', active: false },
                { icon: FileText, label: 'Documents', active: false },
                { icon: Settings, label: 'Settings', active: false },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
                  style={{
                    background: item.active ? 'var(--tassir-navy)' : 'transparent',
                    color: item.active ? 'white' : 'var(--tassir-text-primary)'
                  }}
                >
                  <item.icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </ComponentShowcase>

      {/* Steps/Wizard */}
      <ComponentShowcase
        title="Progress Steps"
        description="Multi-step process indicators"
        icon={NavIcon}
      >
        <div className="tassir-card p-8">
          <div className="flex items-center justify-between">
            {[
              { number: 1, label: 'Personal Info', status: 'completed' },
              { number: 2, label: 'Account Setup', status: 'active' },
              { number: 3, label: 'Preferences', status: 'pending' },
              { number: 4, label: 'Review', status: 'pending' },
            ].map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2"
                    style={{
                      background: step.status === 'completed' ? 'var(--tassir-success)' :
                                step.status === 'active' ? 'var(--tassir-navy)' :
                                'var(--tassir-section)',
                      color: step.status === 'pending' ? 'var(--tassir-text-muted)' : 'white'
                    }}
                  >
                    {step.status === 'completed' ? '✓' : step.number}
                  </div>
                  <span 
                    className="text-sm font-medium text-center"
                    style={{ 
                      color: step.status === 'active' ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)' 
                    }}
                  >
                    {step.label}
                  </span>
                </div>
                {index < 3 && (
                  <div 
                    className="flex-1 h-0.5 mx-4"
                    style={{ 
                      background: step.status === 'completed' ? 'var(--tassir-success)' : 'var(--tassir-section)' 
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
