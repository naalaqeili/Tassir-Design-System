import { Table, List, Grid } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";

export default function DataDisplayPage() {
  const tableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager', status: 'Active' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Data Display</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Tables, lists, and data presentation components for complex information.
        </p>
      </div>

      {/* Tables */}
      <ComponentShowcase
        title="Data Tables"
        description="Enterprise-grade tables with sorting, filtering, and pagination"
        icon={Table}
      >
        <div className="space-y-6">
          {/* Standard Table */}
          <div className="tassir-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: 'var(--tassir-section)' }}>
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      ID
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      Name
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => (
                    <tr 
                      key={row.id}
                      className="border-b hover:bg-white/30 transition-colors"
                      style={{ borderColor: 'var(--tassir-glass-border)' }}
                    >
                      <td className="px-6 py-4 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        {row.id}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                        {row.name}
                      </td>
                      <td className="px-6 py-4 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        {row.email}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: row.role === 'Admin' ? 'var(--tassir-purple)' :
                                      row.role === 'Manager' ? 'var(--tassir-orange)' :
                                      'var(--tassir-section)',
                            color: row.role === 'User' ? 'var(--tassir-navy)' : 'white'
                          }}
                        >
                          {row.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: row.status === 'Active' ? 'var(--tassir-success)' : 'var(--tassir-section)',
                            color: row.status === 'Active' ? 'white' : 'var(--tassir-text-secondary)'
                          }}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compact Table */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Compact Table</h3>
            <div className="tassir-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ background: 'var(--tassir-navy)' }}>
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-white">Project</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-white">Progress</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-white">Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { project: 'Website Redesign', progress: 75, date: 'Feb 15, 2026' },
                      { project: 'Mobile App', progress: 45, date: 'Mar 01, 2026' },
                      { project: 'API Integration', progress: 90, date: 'Feb 10, 2026' },
                    ].map((row, index) => (
                      <tr 
                        key={index}
                        className="border-b"
                        style={{ borderColor: 'var(--tassir-glass-border)' }}
                      >
                        <td className="px-4 py-2 text-sm" style={{ color: 'var(--tassir-navy)' }}>
                          {row.project}
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full" style={{ background: 'var(--tassir-section)' }}>
                              <div 
                                className="h-full rounded-full"
                                style={{ 
                                  width: `${row.progress}%`,
                                  background: row.progress >= 80 ? 'var(--tassir-success)' :
                                           row.progress >= 50 ? 'var(--tassir-orange)' :
                                           'var(--tassir-info)'
                                }}
                              />
                            </div>
                            <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                              {row.progress}%
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                          {row.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Lists */}
      <ComponentShowcase
        title="Lists"
        description="Organized list layouts for various content types"
        icon={List}
      >
        <div className="space-y-6">
          {/* Simple List */}
          <div className="tassir-card p-6">
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Simple List</h3>
            <ul className="space-y-3">
              {['Dashboard Overview', 'User Management', 'System Settings', 'Reports & Analytics', 'Security Audit'].map((item) => (
                <li 
                  key={item}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/30 transition-colors cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: 'var(--tassir-navy)' }} />
                  <span style={{ color: 'var(--tassir-text-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rich List */}
          <div className="tassir-card p-6">
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Rich List Items</h3>
            <div className="space-y-3">
              {[
                { title: 'System Update', description: 'New features have been deployed', time: '2 hours ago', type: 'info' },
                { title: 'Security Alert', description: 'Unusual login detected from new location', time: '5 hours ago', type: 'warning' },
                { title: 'Backup Complete', description: 'All data successfully backed up', time: '1 day ago', type: 'success' },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-white/30 transition-colors cursor-pointer"
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: item.type === 'info' ? 'var(--tassir-info)' :
                                item.type === 'warning' ? 'var(--tassir-warning)' :
                                'var(--tassir-success)',
                      color: 'white'
                    }}
                  >
                    {item.type === 'info' ? 'ℹ' : item.type === 'warning' ? '⚠' : '✓'}
                  </div>
                  <div className="flex-1">
                    <h4 style={{ color: 'var(--tassir-navy)' }}>{item.title}</h4>
                    <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      {item.description}
                    </p>
                    <small style={{ color: 'var(--tassir-text-muted)' }}>
                      {item.time}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Grid Layouts */}
      <ComponentShowcase
        title="Grid Layouts"
        description="Card grids for content organization"
        icon={Grid}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Total Users', value: '12,543', change: '+12%', color: 'var(--tassir-navy)' },
            { title: 'Active Sessions', value: '3,421', change: '+5%', color: 'var(--tassir-success)' },
            { title: 'Revenue', value: '$84,290', change: '+18%', color: 'var(--tassir-orange)' },
            { title: 'Support Tickets', value: '142', change: '-8%', color: 'var(--tassir-info)' },
            { title: 'System Uptime', value: '99.9%', change: '0%', color: 'var(--tassir-success)' },
            { title: 'AI Predictions', value: '1,234', change: '+42%', color: 'var(--tassir-purple)' },
          ].map((item) => (
            <div key={item.title} className="tassir-card p-6 space-y-3">
              <h4 style={{ color: 'var(--tassir-text-secondary)' }}>{item.title}</h4>
              <div className="text-3xl font-bold" style={{ color: item.color }}>
                {item.value}
              </div>
              <div 
                className="text-sm font-medium"
                style={{ 
                  color: item.change.startsWith('+') ? 'var(--tassir-success)' : 
                        item.change.startsWith('-') ? 'var(--tassir-error)' : 
                        'var(--tassir-text-secondary)' 
                }}
              >
                {item.change} from last month
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      {/* Definition List */}
      <ComponentShowcase
        title="Definition Lists"
        description="Key-value pair layouts for specifications and details"
        icon={List}
      >
        <div className="tassir-card p-6">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { term: 'Organization', definition: 'Government Agency' },
              { term: 'License Type', definition: 'Enterprise' },
              { term: 'Users', definition: '500+ employees' },
              { term: 'Deployment', definition: 'On-Premise' },
              { term: 'Support Level', definition: '24/7 Priority' },
              { term: 'Contract Period', definition: '3 Years' },
            ].map((item) => (
              <div key={item.term} className="space-y-1">
                <dt className="text-sm font-medium" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {item.term}
                </dt>
                <dd className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </ComponentShowcase>
    </div>
  );
}
