import { Building2, FileUp, Search, Filter, Users, FolderTree, LayoutGrid } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function EnterprisePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Enterprise Components</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Advanced components for complex enterprise applications: Kanban, file management, search, and more.
        </p>
      </div>

      <ComponentShowcase title="Advanced Search" description="Faceted search with filters and suggestions" icon={Search}>
        <div className="tassir-card p-6 space-y-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search 
                size={20} 
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--tassir-text-secondary)' }}
              />
              <input
                type="text"
                placeholder="Search documents, users, projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>
            <button 
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              <Filter size={18} />
              Filters
            </button>
          </div>

          <div className="flex gap-2">
            {['all', 'documents', 'users', 'projects'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className="px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all"
                style={{
                  background: selectedFilter === filter ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                  color: selectedFilter === filter ? 'white' : 'var(--tassir-text-primary)'
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {searchQuery && (
            <div className="space-y-2">
              <p className="text-sm font-medium" style={{ color: 'var(--tassir-text-secondary)' }}>
                Suggestions:
              </p>
              {['Project Management System', 'User Dashboard', 'Annual Report 2025'].map((suggestion) => (
                <button
                  key={suggestion}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-white/50 transition-colors"
                >
                  <span style={{ color: 'var(--tassir-text-primary)' }}>{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Kanban Board" description="Project management and workflow visualization" icon={LayoutGrid}>
        <div className="overflow-x-auto">
          <div className="flex gap-4 min-w-max p-4">
            {[
              { title: 'To Do', count: 5, color: 'var(--tassir-info)' },
              { title: 'In Progress', count: 3, color: 'var(--tassir-orange)' },
              { title: 'Review', count: 2, color: 'var(--tassir-warning)' },
              { title: 'Done', count: 8, color: 'var(--tassir-success)' },
            ].map((column) => (
              <div key={column.title} className="w-80 flex-shrink-0">
                <div 
                  className="p-4 rounded-lg mb-3"
                  style={{ background: column.color }}
                >
                  <div className="flex items-center justify-between text-white">
                    <h3 className="font-semibold text-white">{column.title}</h3>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-white/20">
                      {column.count}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {Array.from({ length: Math.min(2, column.count) }).map((_, i) => (
                    <div 
                      key={i}
                      className="tassir-card p-4 space-y-2 cursor-move hover:shadow-lg transition-shadow"
                    >
                      <h4 style={{ color: 'var(--tassir-navy)' }}>
                        Task {i + 1}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        Brief description of the task
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        <div 
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                          style={{ background: 'var(--tassir-navy)', color: 'white' }}
                        >
                          JD
                        </div>
                        <span 
                          className="px-2 py-0.5 rounded text-xs"
                          style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}
                        >
                          High Priority
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="File Upload" description="Drag and drop file management" icon={FileUp}>
        <div className="tassir-card p-8">
          <div 
            className="border-2 border-dashed rounded-lg p-12 text-center transition-all hover:bg-white/30 cursor-pointer"
            style={{ borderColor: 'var(--tassir-navy)' }}
          >
            <FileUp size={48} className="mx-auto mb-4" style={{ color: 'var(--tassir-navy)' }} />
            <h3 style={{ color: 'var(--tassir-navy)' }}>
              Drop files here or click to upload
            </h3>
            <p className="text-sm mt-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              Supports: PDF, DOC, XLS, PNG, JPG (Max 10MB)
            </p>
            <button 
              className="mt-6 px-6 py-3 rounded-lg font-medium"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              Select Files
            </button>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
              Uploaded Files:
            </p>
            {[
              { name: 'Annual_Report_2025.pdf', size: '2.4 MB', progress: 100 },
              { name: 'Budget_Analysis.xlsx', size: '1.8 MB', progress: 65 },
            ].map((file) => (
              <div 
                key={file.name}
                className="p-4 rounded-lg flex items-center gap-4"
                style={{ background: 'var(--tassir-section)' }}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--tassir-navy)' }}
                >
                  <FileUp size={20} color="white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm" style={{ color: 'var(--tassir-navy)' }}>
                    {file.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    {file.size}
                  </p>
                  <div className="mt-1 h-1 rounded-full" style={{ background: 'var(--tassir-glass-bg)' }}>
                    <div 
                      className="h-full rounded-full"
                      style={{ 
                        width: `${file.progress}%`,
                        background: file.progress === 100 ? 'var(--tassir-success)' : 'var(--tassir-orange)'
                      }}
                    />
                  </div>
                </div>
                <button style={{ color: 'var(--tassir-text-secondary)' }}>
                  {file.progress === 100 ? '✓' : '×'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Tree View" description="Hierarchical data navigation" icon={FolderTree}>
        <div className="tassir-card p-6">
          <div className="space-y-2">
            <div className="font-medium flex items-center gap-2" style={{ color: 'var(--tassir-navy)' }}>
              <span>▼</span>
              <FolderTree size={18} />
              <span>Root Directory</span>
            </div>
            <div className="ml-6 space-y-2">
              <div className="font-medium flex items-center gap-2" style={{ color: 'var(--tassir-navy)' }}>
                <span>▼</span>
                <FolderTree size={18} />
                <span>Documents</span>
              </div>
              <div className="ml-6 space-y-1">
                <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/30 cursor-pointer" style={{ color: 'var(--tassir-text-secondary)' }}>
                  <span>📄</span>
                  <span>Annual Report.pdf</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/30 cursor-pointer" style={{ color: 'var(--tassir-text-secondary)' }}>
                  <span>📄</span>
                  <span>Budget 2026.xlsx</span>
                </div>
              </div>
              <div className="font-medium flex items-center gap-2" style={{ color: 'var(--tassir-navy)' }}>
                <span>▶</span>
                <FolderTree size={18} />
                <span>Projects</span>
              </div>
              <div className="font-medium flex items-center gap-2" style={{ color: 'var(--tassir-navy)' }}>
                <span>▶</span>
                <FolderTree size={18} />
                <span>Archive</span>
              </div>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Command Palette" description="Quick navigation and actions" icon={Search}>
        <div className="tassir-card p-6 max-w-2xl mx-auto">
          <div className="relative mb-4">
            <Search 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--tassir-text-secondary)' }}
            />
            <input
              type="text"
              placeholder="Type a command or search..."
              className="w-full pl-12 pr-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs px-2 py-1" style={{ color: 'var(--tassir-text-muted)' }}>
              QUICK ACTIONS
            </p>
            {[
              { icon: '📄', label: 'Create New Document', shortcut: '⌘N' },
              { icon: '👥', label: 'Add Team Member', shortcut: '⌘U' },
              { icon: '⚙️', label: 'Open Settings', shortcut: '⌘,' },
            ].map((action) => (
              <button
                key={action.label}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <span>{action.icon}</span>
                  <span style={{ color: 'var(--tassir-text-primary)' }}>{action.label}</span>
                </div>
                <span 
                  className="px-2 py-1 rounded text-xs"
                  style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}
                >
                  {action.shortcut}
                </span>
              </button>
            ))}
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
