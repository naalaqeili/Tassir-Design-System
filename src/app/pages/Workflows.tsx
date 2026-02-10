import { useState, useEffect } from 'react';
import { GlassCard } from "../components/GlassCard";
import { TassirButton } from "../components/TassirButton";
import { Modal } from "../components/Modal";
import { GlassInput } from "../components/GlassInput";
import { toast } from "sonner";
import { 
  GitBranch, 
  Play, 
  Pause, 
  CheckCircle, 
  Clock,
  AlertCircle,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Trash2,
  Edit,
  Eye,
  StopCircle,
  X
} from "lucide-react";

interface Workflow {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'completed' | 'paused';
  stage: string;
  progress: number;
  assignee: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  updated: string;
}

const initialWorkflows: Workflow[] = [
  {
    id: 'WF-4821',
    name: 'Document Approval Pipeline',
    status: 'active',
    stage: 'Review',
    progress: 65,
    assignee: 'Review Team',
    priority: 'high',
    updated: '2 minutes ago',
  },
  {
    id: 'WF-4820',
    name: 'Compliance Verification Process',
    status: 'active',
    stage: 'Analysis',
    progress: 42,
    assignee: 'Compliance Dept.',
    priority: 'critical',
    updated: '12 minutes ago',
  },
  {
    id: 'WF-4819',
    name: 'Resource Allocation Workflow',
    status: 'pending',
    stage: 'Awaiting Input',
    progress: 25,
    assignee: 'Operations',
    priority: 'medium',
    updated: '1 hour ago',
  },
  {
    id: 'WF-4818',
    name: 'Data Migration Sequence',
    status: 'completed',
    stage: 'Completed',
    progress: 100,
    assignee: 'IT Infrastructure',
    priority: 'high',
    updated: '3 hours ago',
  },
  {
    id: 'WF-4817',
    name: 'Quarterly Report Generation',
    status: 'active',
    stage: 'Processing',
    progress: 88,
    assignee: 'Analytics Team',
    priority: 'medium',
    updated: '5 hours ago',
  },
];

const workflowStages = [
  { name: 'Initiation', count: 12 },
  { name: 'In Progress', count: 34 },
  { name: 'Review', count: 18 },
  { name: 'Approval', count: 9 },
  { name: 'Completed', count: 127 },
];

export function Workflows() {
  const [workflows, setWorkflows] = useState<Workflow[]>(initialWorkflows);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showNewWorkflowModal, setShowNewWorkflowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Real-time progress simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setWorkflows(prev => prev.map(wf => {
        if (wf.status === 'active' && wf.progress < 100) {
          return {
            ...wf,
            progress: Math.min(wf.progress + Math.random() * 2, 100)
          };
        }
        return wf;
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredWorkflows = workflows.filter(wf => {
    const matchesSearch = wf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wf.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || wf.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handlePlayWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(wf => 
      wf.id === id ? { ...wf, status: 'active' } : wf
    ));
    toast.success("Workflow Started", {
      description: `Workflow ${id} is now active`
    });
  };

  const handlePauseWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(wf => 
      wf.id === id ? { ...wf, status: 'paused' } : wf
    ));
    toast.info("Workflow Paused", {
      description: `Workflow ${id} has been paused`
    });
  };

  const handleDeleteWorkflow = (id: string) => {
    setWorkflows(prev => prev.filter(wf => wf.id !== id));
    setShowDetailsModal(false);
    toast.success("Workflow Deleted", {
      description: "Workflow removed successfully"
    });
  };

  const handleViewDetails = (workflow: Workflow) => {
    setSelectedWorkflow(workflow);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'var(--tassir-info)';
      case 'completed': return 'var(--tassir-success)';
      case 'pending': return 'var(--tassir-orange)';
      case 'paused': return 'var(--tassir-text-muted)';
      default: return 'var(--tassir-text-muted)';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'var(--tassir-error)';
      case 'high': return 'var(--tassir-orange)';
      case 'medium': return 'var(--tassir-info)';
      default: return 'var(--tassir-text-muted)';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ color: 'var(--tassir-navy)' }}>Workflow Management</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
            Monitor and manage automated workflows and processes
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
              placeholder="Search workflows..."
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
          <div className="relative">
            <TassirButton 
              variant="secondary"
              onClick={() => setShowFilterMenu(!showFilterMenu)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </TassirButton>
            {showFilterMenu && (
              <div 
                className="absolute right-0 top-full mt-2 w-48 rounded-lg border shadow-lg z-10 p-2"
                style={{ 
                  background: 'white',
                  borderColor: 'var(--tassir-glass-border)'
                }}
              >
                {['all', 'active', 'pending', 'paused', 'completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => {
                      setFilterStatus(status);
                      setShowFilterMenu(false);
                      toast.info("Filter Applied", {
                        description: `Showing ${status} workflows`
                      });
                    }}
                    className="w-full text-left px-3 py-2 rounded text-sm hover:bg-gray-50 transition-colors"
                    style={{
                      color: filterStatus === status ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
                      fontWeight: filterStatus === status ? 500 : 400
                    }}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            )}
          </div>
          <TassirButton 
            variant="primary"
            onClick={() => setShowNewWorkflowModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Workflow
          </TassirButton>
        </div>
      </div>

      {/* Stage Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {workflowStages.map((stage) => (
          <GlassCard key={stage.name}>
            <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {stage.name}
            </div>
            <div className="text-2xl font-semibold mt-2" style={{ color: 'var(--tassir-navy)' }}>
              {stage.count}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Workflows List */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 style={{ color: 'var(--tassir-navy)' }}>Active Workflows</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              Real-time workflow status and progress tracking ({filteredWorkflows.length} workflows)
            </p>
          </div>
        </div>

        {filteredWorkflows.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-20" style={{ color: 'var(--tassir-navy)' }} />
            <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
              No workflows found matching your criteria
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredWorkflows.map((workflow) => (
              <div
                key={workflow.id}
                className="p-5 rounded-lg border transition-all hover:shadow-md"
                style={{
                  borderColor: 'var(--tassir-glass-border)',
                  background: 'rgba(255, 255, 255, 0.5)',
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className="p-2 rounded-lg"
                      style={{ background: 'rgba(15, 29, 74, 0.06)' }}
                    >
                      <GitBranch className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 style={{ color: 'var(--tassir-navy)' }}>{workflow.name}</h4>
                        <div
                          className="text-xs px-2 py-0.5 rounded"
                          style={{
                            background: `${getStatusColor(workflow.status)}15`,
                            color: getStatusColor(workflow.status),
                            fontWeight: 500,
                          }}
                        >
                          {workflow.status}
                        </div>
                        <div
                          className="text-xs px-2 py-0.5 rounded"
                          style={{
                            background: `${getPriorityColor(workflow.priority)}15`,
                            color: getPriorityColor(workflow.priority),
                            fontWeight: 500,
                          }}
                        >
                          {workflow.priority}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                        <span>{workflow.id}</span>
                        <span>•</span>
                        <span>Stage: {workflow.stage}</span>
                        <span>•</span>
                        <span>Assigned: {workflow.assignee}</span>
                        <span>•</span>
                        <span>{workflow.updated}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {workflow.status === 'active' && (
                      <TassirButton 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handlePauseWorkflow(workflow.id)}
                      >
                        <Pause className="w-4 h-4" />
                      </TassirButton>
                    )}
                    {(workflow.status === 'pending' || workflow.status === 'paused') && (
                      <TassirButton 
                        variant="accent" 
                        size="sm"
                        onClick={() => handlePlayWorkflow(workflow.id)}
                      >
                        <Play className="w-4 h-4" />
                      </TassirButton>
                    )}
                    <TassirButton 
                      variant="secondary" 
                      size="sm"
                      onClick={() => handleViewDetails(workflow)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </TassirButton>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: 'var(--tassir-text-muted)' }}>Progress</span>
                    <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                      {Math.round(workflow.progress)}%
                    </span>
                  </div>
                  <div 
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${workflow.progress}%`,
                        background: workflow.status === 'completed' 
                          ? 'var(--tassir-success)' 
                          : 'var(--tassir-navy)',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{ background: 'rgba(16, 185, 129, 0.1)' }}
            >
              <CheckCircle className="w-6 h-6" style={{ color: 'var(--tassir-success)' }} />
            </div>
            <div>
              <div className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                Completed Today
              </div>
              <div className="text-2xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                {workflows.filter(wf => wf.status === 'completed').length}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{ background: 'rgba(255, 131, 41, 0.1)' }}
            >
              <Clock className="w-6 h-6" style={{ color: 'var(--tassir-orange)' }} />
            </div>
            <div>
              <div className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                Avg. Completion Time
              </div>
              <div className="text-2xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                4.2h
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{ background: 'rgba(239, 68, 68, 0.1)' }}
            >
              <AlertCircle className="w-6 h-6" style={{ color: 'var(--tassir-error)' }} />
            </div>
            <div>
              <div className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                Attention Required
              </div>
              <div className="text-2xl font-semibold" style={{ color: 'var(--tassir-navy)' }}>
                {workflows.filter(wf => wf.priority === 'critical').length}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* New Workflow Modal */}
      <Modal
        isOpen={showNewWorkflowModal}
        onClose={() => setShowNewWorkflowModal(false)}
        title="Create New Workflow"
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
              Workflow Name
            </label>
            <GlassInput placeholder="Enter workflow name..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Priority
              </label>
              <select 
                className="w-full px-4 py-2.5 rounded-lg border"
                style={{
                  borderColor: 'var(--tassir-glass-border)',
                  background: 'white',
                  color: 'var(--tassir-navy)',
                }}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                Assignee
              </label>
              <GlassInput placeholder="Select assignee..." />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-4">
            <TassirButton variant="ghost" onClick={() => setShowNewWorkflowModal(false)}>
              Cancel
            </TassirButton>
            <TassirButton 
              variant="primary"
              onClick={() => {
                setShowNewWorkflowModal(false);
                toast.success("Workflow Created", {
                  description: "New workflow added successfully"
                });
              }}
            >
              Create Workflow
            </TassirButton>
          </div>
        </div>
      </Modal>

      {/* Workflow Details Modal */}
      {selectedWorkflow && (
        <Modal
          isOpen={showDetailsModal}
          onClose={() => setShowDetailsModal(false)}
          title={`Workflow Details: ${selectedWorkflow.id}`}
          maxWidth="lg"
        >
          <div className="space-y-6">
            <div>
              <h4 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>{selectedWorkflow.name}</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                    Status
                  </div>
                  <div
                    className="text-sm px-2 py-1 rounded inline-block"
                    style={{
                      background: `${getStatusColor(selectedWorkflow.status)}15`,
                      color: getStatusColor(selectedWorkflow.status),
                      fontWeight: 500,
                    }}
                  >
                    {selectedWorkflow.status}
                  </div>
                </div>
                <div>
                  <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                    Priority
                  </div>
                  <div
                    className="text-sm px-2 py-1 rounded inline-block"
                    style={{
                      background: `${getPriorityColor(selectedWorkflow.priority)}15`,
                      color: getPriorityColor(selectedWorkflow.priority),
                      fontWeight: 500,
                    }}
                  >
                    {selectedWorkflow.priority}
                  </div>
                </div>
                <div>
                  <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                    Current Stage
                  </div>
                  <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {selectedWorkflow.stage}
                  </div>
                </div>
                <div>
                  <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
                    Assigned To
                  </div>
                  <div className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    {selectedWorkflow.assignee}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs mb-2" style={{ color: 'var(--tassir-text-muted)' }}>
                Progress: {Math.round(selectedWorkflow.progress)}%
              </div>
              <div 
                className="h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(15, 29, 74, 0.08)' }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${selectedWorkflow.progress}%`,
                    background: 'var(--tassir-navy)',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              <TassirButton 
                variant="ghost"
                onClick={() => {
                  if (confirm('Are you sure you want to delete this workflow?')) {
                    handleDeleteWorkflow(selectedWorkflow.id);
                  }
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </TassirButton>
              {selectedWorkflow.status === 'active' && (
                <TassirButton 
                  variant="secondary"
                  onClick={() => {
                    handlePauseWorkflow(selectedWorkflow.id);
                    setShowDetailsModal(false);
                  }}
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Workflow
                </TassirButton>
              )}
              {(selectedWorkflow.status === 'pending' || selectedWorkflow.status === 'paused') && (
                <TassirButton 
                  variant="primary"
                  onClick={() => {
                    handlePlayWorkflow(selectedWorkflow.id);
                    setShowDetailsModal(false);
                  }}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Workflow
                </TassirButton>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}