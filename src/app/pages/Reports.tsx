import { useState } from 'react';
import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { Modal } from "../components/Modal";
import { GlassInput } from "../components/GlassInput";
import { GlassDropdown, DropdownOption } from "../components/GlassDropdown";
import { toast } from "sonner";
import { 
  FileText, 
  Download, 
  Calendar,
  Filter,
  Share2,
  Eye,
  Search,
  X,
  Plus,
  Trash2,
  Mail,
  FileDown,
  Loader
} from "lucide-react";

interface Report {
  id: string;
  title: string;
  category: string;
  generatedBy: string;
  date: string;
  size: string;
  format: string;
  status: 'completed' | 'processing' | 'failed';
}

const initialReports: Report[] = [
  {
    id: 'RPT-2024-Q1-001',
    title: 'Q1 2026 Operational Performance Report',
    category: 'Performance',
    generatedBy: 'Analytics Engine',
    date: '2026-02-01',
    size: '2.4 MB',
    format: 'PDF',
    status: 'completed',
  },
  {
    id: 'RPT-2024-001-28',
    title: 'Weekly Security Audit Summary',
    category: 'Security',
    generatedBy: 'Security System',
    date: '2026-02-03',
    size: '1.8 MB',
    format: 'PDF',
    status: 'completed',
  },
  {
    id: 'RPT-2024-COMP-14',
    title: 'Compliance Review - January 2026',
    category: 'Compliance',
    generatedBy: 'Compliance Module',
    date: '2026-02-02',
    size: '3.1 MB',
    format: 'PDF',
    status: 'completed',
  },
  {
    id: 'RPT-2024-FIN-089',
    title: 'Financial Analysis Report',
    category: 'Finance',
    generatedBy: 'M. Johnson',
    date: '2026-01-31',
    size: '5.2 MB',
    format: 'XLSX',
    status: 'completed',
  },
  {
    id: 'RPT-2024-OPS-142',
    title: 'Operations Dashboard Summary',
    category: 'Operations',
    generatedBy: 'System',
    date: '2026-02-04',
    size: '1.2 MB',
    format: 'PDF',
    status: 'processing',
  },
];

const reportCategories = [
  { name: 'All Reports', count: 847 },
  { name: 'Performance', count: 142 },
  { name: 'Security', count: 89 },
  { name: 'Compliance', count: 156 },
  { name: 'Finance', count: 234 },
  { name: 'Operations', count: 226 },
];

export function Reports() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [selectedCategory, setSelectedCategory] = useState('All Reports');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [downloadingReports, setDownloadingReports] = useState<Set<string>>(new Set());

  const filteredReports = reports.filter(report => {
    const matchesCategory = selectedCategory === 'All Reports' || report.category === selectedCategory;
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (reportId: string, reportTitle: string) => {
    setDownloadingReports(prev => new Set(prev).add(reportId));
    
    toast.promise(
      new Promise((resolve) => setTimeout(() => {
        setDownloadingReports(prev => {
          const next = new Set(prev);
          next.delete(reportId);
          return next;
        });
        resolve(true);
      }, 2000)),
      {
        loading: `Preparing ${reportTitle}...`,
        success: 'Report downloaded successfully',
        error: 'Download failed'
      }
    );
  };

  const handleView = (report: Report) => {
    setSelectedReport(report);
    setShowPreviewModal(true);
  };

  const handleShare = (report: Report) => {
    setSelectedReport(report);
    setShowShareModal(true);
  };

  const handleDelete = (reportId: string) => {
    setReports(prev => prev.filter(r => r.id !== reportId));
    toast.success("Report Deleted", {
      description: "Report removed from repository"
    });
  };

  const handleGenerateReport = () => {
    const newReport: Report = {
      id: `RPT-2026-${Math.floor(Math.random() * 1000)}`,
      title: 'Custom Generated Report',
      category: 'Operations',
      generatedBy: 'User',
      date: new Date().toISOString().split('T')[0],
      size: '0 KB',
      format: 'PDF',
      status: 'processing'
    };

    setReports(prev => [newReport, ...prev]);
    setShowGenerateModal(false);

    toast.promise(
      new Promise((resolve) => setTimeout(() => {
        setReports(prev => prev.map(r => 
          r.id === newReport.id 
            ? { ...r, status: 'completed', size: '1.4 MB' }
            : r
        ));
        resolve(true);
      }, 5000)),
      {
        loading: 'Generating report...',
        success: 'Report generated successfully',
        error: 'Report generation failed'
      }
    );
  };

  const reportTypeOptions: DropdownOption[] = [
    { value: 'performance', label: 'Performance Report' },
    { value: 'security', label: 'Security Audit' },
    { value: 'compliance', label: 'Compliance Review' },
    { value: 'finance', label: 'Financial Analysis' },
    { value: 'operations', label: 'Operations Summary' },
  ];

  const formatOptions: DropdownOption[] = [
    { value: 'pdf', label: 'PDF Document' },
    { value: 'xlsx', label: 'Excel Spreadsheet' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'docx', label: 'Word Document' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ color: 'var(--tassir-navy)' }}>Reports Repository</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            Access and manage generated reports and documentation
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search 
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" 
              style={{ color: 'var(--tassir-text-muted)' }}
            />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg border text-sm"
              style={{
                borderColor: 'var(--tassir-glass-border)',
                background: 'white',
                color: 'var(--tassir-navy)',
              }}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
              </button>
            )}
          </div>
          <TassirButton 
            variant="primary" 
            size="sm"
            onClick={() => setShowGenerateModal(true)}
          >
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </TassirButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div>
          <GlassCard>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>
              Categories
            </h3>
            <div className="space-y-2">
              {reportCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => {
                    setSelectedCategory(category.name);
                    toast.info("Category Filter", {
                      description: `Showing ${category.name.toLowerCase()}`
                    });
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all hover:bg-gray-50"
                  style={{
                    background: selectedCategory === category.name ? 'rgba(15, 29, 74, 0.06)' : 'transparent',
                    color: selectedCategory === category.name ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
                    fontWeight: selectedCategory === category.name ? 500 : 400,
                  }}
                >
                  <span className="text-sm">{category.name}</span>
                  <span 
                    className="text-xs px-2 py-0.5 rounded"
                    style={{ 
                      background: 'rgba(15, 29, 74, 0.08)',
                      color: 'var(--tassir-text-muted)'
                    }}
                  >
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="mt-6">
            <h4 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>
              Quick Stats
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>This Month</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>48</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>This Week</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>12</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>Today</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>3</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Reports List */}
        <div className="lg:col-span-3">
          <GlassCard>
            {filteredReports.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" style={{ color: 'var(--tassir-navy)' }} />
                <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                  No reports found matching your criteria
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    className="p-5 rounded-lg border transition-all hover:shadow-md"
                    style={{
                      borderColor: 'var(--tassir-glass-border)',
                      background: 'rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className="p-3 rounded-lg"
                          style={{ background: 'rgba(15, 29, 74, 0.06)' }}
                        >
                          {report.status === 'processing' ? (
                            <Loader className="w-6 h-6 animate-spin" style={{ color: 'var(--tassir-orange)' }} />
                          ) : (
                            <FileText className="w-6 h-6" style={{ color: 'var(--tassir-navy)' }} />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1" style={{ color: 'var(--tassir-navy)' }}>
                            {report.title}
                          </h4>
                          <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                            <span>{report.id}</span>
                            <span>•</span>
                            <span>{report.category}</span>
                            <span>•</span>
                            <span>Generated by {report.generatedBy}</span>
                          </div>
                        </div>
                      </div>
                      <div
                        className="text-xs px-2 py-1 rounded"
                        style={{
                          background: report.status === 'completed' 
                            ? 'rgba(16, 185, 129, 0.1)' 
                            : report.status === 'processing'
                            ? 'rgba(255, 131, 41, 0.1)'
                            : 'rgba(239, 68, 68, 0.1)',
                          color: report.status === 'completed' 
                            ? 'var(--tassir-success)' 
                            : report.status === 'processing'
                            ? 'var(--tassir-orange)'
                            : 'var(--tassir-error)',
                          fontWeight: 500,
                        }}
                      >
                        {report.status}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        <span>{new Date(report.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                        <span>•</span>
                        <span 
                          className="px-2 py-0.5 rounded text-xs"
                          style={{ 
                            background: 'rgba(15, 29, 74, 0.08)',
                            fontWeight: 500
                          }}
                        >
                          {report.format}
                        </span>
                      </div>

                      {report.status === 'completed' && (
                        <div className="flex items-center gap-2">
                          <TassirButton 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleView(report)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </TassirButton>
                          <TassirButton 
                            variant="secondary" 
                            size="sm"
                            onClick={() => handleDownload(report.id, report.title)}
                            disabled={downloadingReports.has(report.id)}
                          >
                            {downloadingReports.has(report.id) ? (
                              <>
                                <Loader className="w-4 h-4 mr-1 animate-spin" />
                                Downloading...
                              </>
                            ) : (
                              <>
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </>
                            )}
                          </TassirButton>
                          <TassirButton 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleShare(report)}
                          >
                            <Share2 className="w-4 h-4" />
                          </TassirButton>
                          <TassirButton 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this report?')) {
                                handleDelete(report.id);
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </TassirButton>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
              Showing {filteredReports.length} of 847 reports
            </div>
            <div className="flex gap-2">
              <TassirButton 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </TassirButton>
              {[1, 2, 3, 4, 5].map((page) => (
                <TassirButton 
                  key={page}
                  variant={page === currentPage ? "primary" : "ghost"} 
                  size="sm"
                  className="w-10"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </TassirButton>
              ))}
              <TassirButton 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </TassirButton>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Report Modal */}
      <Modal
        isOpen={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        title="Generate New Report"
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              Report Title
            </label>
            <GlassInput placeholder="Enter report title..." />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Report Type
              </label>
              <GlassDropdown
                value="performance"
                onChange={() => {}}
                options={reportTypeOptions}
              />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Output Format
              </label>
              <GlassDropdown
                value="pdf"
                onChange={() => {}}
                options={formatOptions}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Date From
              </label>
              <input
                type="date"
                className="w-full px-4 py-2.5 rounded-lg border"
                style={{
                  borderColor: 'var(--tassir-glass-border)',
                  background: 'white',
                  color: 'var(--tassir-navy)',
                }}
              />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Date To
              </label>
              <input
                type="date"
                className="w-full px-4 py-2.5 rounded-lg border"
                style={{
                  borderColor: 'var(--tassir-glass-border)',
                  background: 'white',
                  color: 'var(--tassir-navy)',
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <TassirButton variant="ghost" onClick={() => setShowGenerateModal(false)}>
              Cancel
            </TassirButton>
            <TassirButton variant="primary" onClick={handleGenerateReport}>
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </TassirButton>
          </div>
        </div>
      </Modal>

      {/* Preview Modal */}
      {selectedReport && (
        <Modal
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          title={selectedReport.title}
          maxWidth="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 p-4 rounded-lg" style={{ background: 'rgba(15, 29, 74, 0.03)' }}>
              <div>
                <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                  Report ID
                </div>
                <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {selectedReport.id}
                </div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                  Category
                </div>
                <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {selectedReport.category}
                </div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                  Generated
                </div>
                <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {new Date(selectedReport.date).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div 
              className="p-12 rounded-lg text-center"
              style={{ background: 'rgba(15, 29, 74, 0.02)', minHeight: '300px' }}
            >
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-20" style={{ color: 'var(--tassir-navy)' }} />
              <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                Report preview placeholder
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <TassirButton 
                variant="secondary"
                onClick={() => handleDownload(selectedReport.id, selectedReport.title)}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </TassirButton>
            </div>
          </div>
        </Modal>
      )}

      {/* Share Modal */}
      {selectedReport && (
        <Modal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          title="Share Report"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Email Recipients
              </label>
              <GlassInput placeholder="Enter email addresses..." />
              <p className="text-xs mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
                Separate multiple emails with commas
              </p>
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Message (Optional)
              </label>
              <textarea
                placeholder="Add a message..."
                rows={4}
                className="w-full px-4 py-2.5 rounded-lg border resize-none"
                style={{
                  borderColor: 'var(--tassir-glass-border)',
                  background: 'white',
                  color: 'var(--tassir-navy)',
                }}
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <TassirButton variant="ghost" onClick={() => setShowShareModal(false)}>
                Cancel
              </TassirButton>
              <TassirButton 
                variant="primary"
                onClick={() => {
                  setShowShareModal(false);
                  toast.success("Report Shared", {
                    description: "Report sent to recipients successfully"
                  });
                }}
              >
                <Mail className="w-4 h-4 mr-2" />
                Send Report
              </TassirButton>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
