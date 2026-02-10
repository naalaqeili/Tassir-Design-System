import { useState } from 'react';
import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { GlassInput, GlassTextarea } from "../components/GlassInput";
import { GlassDropdown, DropdownOption } from "../components/GlassDropdown";
import { 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  Send,
  Sparkles,
  Paperclip,
  Save,
  X,
  Briefcase,
  Wrench,
  ClipboardList,
  ShieldCheck
} from "lucide-react";

export function DataForms() {
  const [formData, setFormData] = useState({
    requestType: 'operational',
    department: '',
    priority: 'medium',
    title: '',
    description: '',
    assignee: '',
    dueDate: '',
    attachments: false,
    aiReview: false,
  });

  // Request type options with icons
  const requestTypeOptions: DropdownOption[] = [
    { value: 'operational', label: 'Operational Request', icon: <Briefcase className="w-4 h-4" /> },
    { value: 'technical', label: 'Technical Support', icon: <Wrench className="w-4 h-4" /> },
    { value: 'administrative', label: 'Administrative Task', icon: <ClipboardList className="w-4 h-4" /> },
    { value: 'compliance', label: 'Compliance Review', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ color: 'var(--tassir-navy)' }}>Data Entry Form</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            Submit operational requests and workflow initiations
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <GlassCard>
            <h3 className="mb-6" style={{ color: 'var(--tassir-navy)' }}>
              Request Information
            </h3>

            <div className="space-y-5">
              {/* Request Type */}
              <div>
                <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Request Type
                </label>
                <GlassDropdown
                  value={formData.requestType}
                  onChange={(value) => setFormData({ ...formData, requestType: value })}
                  options={requestTypeOptions}
                />
              </div>

              {/* Department */}
              <div>
                <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Department
                </label>
                <GlassInput
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="Enter department name"
                  className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--tassir-glass-border)',
                    background: 'white',
                    color: 'var(--tassir-navy)',
                  }}
                />
              </div>

              {/* Priority */}
              <div>
                <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Priority Level
                </label>
                <div className="flex gap-3">
                  {['low', 'medium', 'high', 'critical'].map((priority) => (
                    <button
                      key={priority}
                      onClick={() => setFormData({ ...formData, priority })}
                      className="flex-1 px-4 py-2.5 rounded-lg border transition-all capitalize"
                      style={{
                        borderColor: formData.priority === priority 
                          ? 'var(--tassir-navy)' 
                          : 'var(--tassir-glass-border)',
                        background: formData.priority === priority 
                          ? 'rgba(15, 29, 74, 0.08)' 
                          : 'white',
                        color: formData.priority === priority 
                          ? 'var(--tassir-navy)' 
                          : 'var(--tassir-text-secondary)',
                        fontWeight: formData.priority === priority ? 500 : 400,
                      }}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Request Title
                </label>
                <GlassInput
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Brief description of the request"
                  className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--tassir-glass-border)',
                    background: 'white',
                    color: 'var(--tassir-navy)',
                  }}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Detailed Description
                </label>
                <GlassTextarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide comprehensive details about the request..."
                  rows={6}
                  className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2 resize-none"
                  style={{
                    borderColor: 'var(--tassir-glass-border)',
                    background: 'white',
                    color: 'var(--tassir-navy)',
                  }}
                />
              </div>

              {/* Assignee and Due Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Assignee
                  </label>
                  <GlassInput
                    type="text"
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    placeholder="Assign to..."
                    className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                    style={{
                      borderColor: 'var(--tassir-glass-border)',
                      background: 'white',
                      color: 'var(--tassir-navy)',
                    }}
                  />
                </div>
                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Due Date
                  </label>
                  <GlassInput
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2"
                    style={{
                      borderColor: 'var(--tassir-glass-border)',
                      background: 'white',
                      color: 'var(--tassir-navy)',
                    }}
                  />
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-3 pt-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.attachments}
                    onChange={(e) => setFormData({ ...formData, attachments: e.target.checked })}
                    className="w-5 h-5 rounded border-2"
                    style={{ borderColor: 'var(--tassir-glass-border)' }}
                  />
                  <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Include supporting documentation attachments
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.aiReview}
                    onChange={(e) => setFormData({ ...formData, aiReview: e.target.checked })}
                    className="w-5 h-5 rounded border-2"
                    style={{ borderColor: 'var(--tassir-glass-border)' }}
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Request AI-powered priority and routing analysis
                    </span>
                    <span 
                      className="text-xs px-2 py-0.5 rounded"
                      style={{ 
                        background: 'rgba(66, 0, 166, 0.1)',
                        color: 'var(--tassir-purple)',
                        fontWeight: 500
                      }}
                    >
                      AI
                    </span>
                  </div>
                </label>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                <TassirButton variant="primary" className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Request
                </TassirButton>
                <TassirButton variant="secondary">
                  <Save className="w-4 h-4 mr-2" />
                  Save Draft
                </TassirButton>
                <TassirButton variant="ghost">
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </TassirButton>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Guidelines */}
          <GlassCard>
            <h4 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>
              Submission Guidelines
            </h4>
            <div className="space-y-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
                <span>Provide clear and concise request details</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
                <span>Select appropriate priority level</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
                <span>Include all relevant stakeholders</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
                <span>Set realistic completion timeframes</span>
              </div>
            </div>
          </GlassCard>

          {/* Recent Submissions */}
          <GlassCard>
            <h4 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>
              Recent Submissions
            </h4>
            <div className="space-y-3">
              {[
                { id: 'REQ-892', title: 'System Access Request', status: 'approved' },
                { id: 'REQ-891', title: 'Budget Allocation Review', status: 'pending' },
                { id: 'REQ-890', title: 'Technical Documentation', status: 'in-progress' },
              ].map((item) => (
                <div 
                  key={item.id}
                  className="p-3 rounded-lg border"
                  style={{ 
                    borderColor: 'var(--tassir-glass-border)',
                    background: 'rgba(255, 255, 255, 0.5)'
                  }}
                >
                  <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                    {item.id}
                  </div>
                  <div className="text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {item.title}
                  </div>
                  <div 
                    className="text-xs px-2 py-0.5 rounded inline-block capitalize"
                    style={{
                      background: item.status === 'approved' 
                        ? 'rgba(16, 185, 129, 0.1)' 
                        : item.status === 'pending'
                        ? 'rgba(255, 131, 41, 0.1)'
                        : 'rgba(59, 130, 246, 0.1)',
                      color: item.status === 'approved' 
                        ? 'var(--tassir-success)' 
                        : item.status === 'pending'
                        ? 'var(--tassir-orange)'
                        : 'var(--tassir-info)',
                      fontWeight: 500,
                    }}
                  >
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}