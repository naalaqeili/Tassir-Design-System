import { useState, DragEvent } from "react";
import { GripVertical, Plus } from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  assignee?: {
    name: string;
    avatar?: string;
  };
  priority?: 'low' | 'medium' | 'high' | 'critical';
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  color?: string;
  limit?: number;
}

interface KanbanBoardProps {
  columns: KanbanColumn[];
  onCardMove: (cardId: string, fromColumn: string, toColumn: string) => void;
  onCardClick?: (card: KanbanCard) => void;
  onAddCard?: (columnId: string) => void;
}

export function KanbanBoard({
  columns,
  onCardMove,
  onCardClick,
  onAddCard
}: KanbanBoardProps) {
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string } | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  const getPriorityColor = (priority?: KanbanCard['priority']) => {
    switch (priority) {
      case 'critical':
        return '#dc2626';
      case 'high':
        return 'var(--tassir-orange)';
      case 'medium':
        return '#eab308';
      case 'low':
        return '#10b981';
      default:
        return 'var(--tassir-text-muted)';
    }
  };

  const handleDragStart = (e: DragEvent, cardId: string, columnId: string) => {
    setDraggedCard({ cardId, columnId });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent, columnId: string) => {
    e.preventDefault();
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: DragEvent, toColumnId: string) => {
    e.preventDefault();
    setDragOverColumn(null);

    if (draggedCard && draggedCard.columnId !== toColumnId) {
      onCardMove(draggedCard.cardId, draggedCard.columnId, toColumnId);
    }
    setDraggedCard(null);
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map((column) => {
        const isOverLimit = column.limit && column.cards.length > column.limit;
        const isDragOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-80"
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div
              className="mb-4 p-4 rounded-xl"
              style={{
                background: column.color || 'rgba(15, 29, 74, 0.05)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3
                  className="text-base"
                  style={{
                    color: 'var(--tassir-navy)',
                    fontWeight: 600,
                  }}
                >
                  {column.title}
                </h3>
                <div
                  className="px-2 py-0.5 rounded-full text-xs"
                  style={{
                    background: isOverLimit ? 'rgba(220, 38, 38, 0.1)' : 'rgba(15, 29, 74, 0.1)',
                    color: isOverLimit ? '#dc2626' : 'var(--tassir-text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  {column.cards.length}
                  {column.limit && `/${column.limit}`}
                </div>
              </div>

              {onAddCard && (
                <TassirButton
                  variant="ghost"
                  size="sm"
                  onClick={() => onAddCard(column.id)}
                  className="w-full"
                  style={{ justifyContent: 'flex-start' }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Card
                </TassirButton>
              )}
            </div>

            {/* Cards Container */}
            <div
              className={`space-y-3 min-h-[200px] p-2 rounded-xl transition-all ${
                isDragOver ? 'ring-2' : ''
              }`}
              style={{
                background: isDragOver ? 'rgba(15, 29, 74, 0.03)' : 'transparent',
                ringColor: isDragOver ? 'var(--tassir-navy)' : undefined,
              }}
            >
              {column.cards.map((card) => (
                <GlassCard
                  key={card.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, card.id, column.id)}
                  onClick={() => onCardClick?.(card)}
                  className={`cursor-move hover:shadow-lg transition-all ${
                    draggedCard?.cardId === card.id ? 'opacity-50' : ''
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-2 mb-2">
                    <GripVertical
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{ color: 'var(--tassir-text-muted)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <h4
                        className="text-sm mb-1"
                        style={{
                          color: 'var(--tassir-navy)',
                          fontWeight: 600,
                        }}
                      >
                        {card.title}
                      </h4>
                      {card.description && (
                        <p
                          className="text-xs line-clamp-2"
                          style={{ color: 'var(--tassir-text-secondary)' }}
                        >
                          {card.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Tags */}
                  {card.tags && card.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {card.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 rounded text-xs"
                          style={{
                            background: 'rgba(15, 29, 74, 0.08)',
                            color: 'var(--tassir-text-secondary)',
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                    {/* Assignee */}
                    {card.assignee && (
                      <div className="flex items-center gap-2">
                        {card.assignee.avatar ? (
                          <img
                            src={card.assignee.avatar}
                            alt={card.assignee.name}
                            className="w-6 h-6 rounded-full"
                          />
                        ) : (
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                            style={{
                              background: 'var(--tassir-navy)',
                              color: 'white',
                              fontWeight: 600,
                            }}
                          >
                            {card.assignee.name.charAt(0)}
                          </div>
                        )}
                        <span
                          className="text-xs"
                          style={{ color: 'var(--tassir-text-muted)' }}
                        >
                          {card.assignee.name}
                        </span>
                      </div>
                    )}

                    {/* Priority */}
                    {card.priority && (
                      <div
                        className="px-2 py-0.5 rounded-full text-xs"
                        style={{
                          background: `${getPriorityColor(card.priority)}20`,
                          color: getPriorityColor(card.priority),
                          fontWeight: 600,
                          textTransform: 'capitalize',
                        }}
                      >
                        {card.priority}
                      </div>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
