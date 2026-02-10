import { useState } from "react";
import { ChevronRight, ChevronDown, Folder, FolderOpen, File } from "lucide-react";

export interface TreeNode {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: TreeNode[];
  metadata?: Record<string, any>;
}

interface TreeViewProps {
  data: TreeNode[];
  onNodeClick?: (node: TreeNode) => void;
  onNodeExpand?: (node: TreeNode) => void;
  defaultExpanded?: string[];
  selectedNodeId?: string;
}

export function TreeView({
  data,
  onNodeClick,
  onNodeExpand,
  defaultExpanded = [],
  selectedNodeId
}: TreeViewProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
    new Set(defaultExpanded)
  );

  const toggleNode = (nodeId: string, node: TreeNode) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
        onNodeExpand?.(node);
      }
      return next;
    });
  };

  const renderNode = (node: TreeNode, level: number = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.id);
    const isSelected = selectedNodeId === node.id;
    const Icon = node.icon || (hasChildren ? (isExpanded ? FolderOpen : Folder) : File);

    return (
      <div key={node.id}>
        <div
          className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-opacity-80 transition-colors cursor-pointer group"
          style={{
            paddingLeft: `${level * 20 + 12}px`,
            background: isSelected ? 'rgba(15, 29, 74, 0.08)' : 'transparent',
          }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(node.id, node);
            }
            onNodeClick?.(node);
          }}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleNode(node.id, node);
              }}
              className="flex-shrink-0"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
              ) : (
                <ChevronRight className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
              )}
            </button>
          )}
          
          {!hasChildren && <div className="w-4" />}
          
          <Icon
            className="w-4 h-4 flex-shrink-0"
            style={{
              color: isSelected ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)',
            }}
          />
          
          <span
            className="text-sm flex-1"
            style={{
              color: isSelected ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
              fontWeight: isSelected ? 600 : 500,
            }}
          >
            {node.label}
          </span>

          {node.metadata?.count !== undefined && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(15, 29, 74, 0.08)',
                color: 'var(--tassir-text-muted)',
                fontWeight: 600,
              }}
            >
              {node.metadata.count}
            </span>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div>
            {node.children!.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="py-2">
      {data.map(node => renderNode(node))}
    </div>
  );
}
