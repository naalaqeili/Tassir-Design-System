import { useState, useEffect, useRef } from "react";
import { Search, ArrowRight, Clock, Hash, FileText, Settings, Command } from "lucide-react";
import { createPortal } from "react-dom";

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  category?: string;
  keywords?: string[];
  onSelect: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  items: CommandItem[];
  isOpen: boolean;
  onClose: () => void;
  placeholder?: string;
  recentItems?: string[];
  onRecentUpdate?: (itemId: string) => void;
}

export function CommandPalette({
  items,
  isOpen,
  onClose,
  placeholder = "Type a command or search...",
  recentItems = [],
  onRecentUpdate
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter items based on query
  const filteredItems = query
    ? items.filter(item => {
        const searchText = `${item.label} ${item.description} ${item.keywords?.join(' ')}`.toLowerCase();
        return searchText.includes(query.toLowerCase());
      })
    : items;

  // Group by category
  const groupedItems = filteredItems.reduce((acc, item) => {
    const category = item.category || 'General';
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {} as Record<string, CommandItem[]>);

  // Get recent items
  const recentItemsList = recentItems
    .map(id => items.find(item => item.id === id))
    .filter(Boolean) as CommandItem[];

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) {
        // Open with Cmd+K or Ctrl+K
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
          e.preventDefault();
          onClose(); // Toggle
        }
        return;
      }

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(i => Math.min(i + 1, filteredItems.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(i => Math.max(i - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            handleSelect(filteredItems[selectedIndex]);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  const handleSelect = (item: CommandItem) => {
    item.onSelect();
    onRecentUpdate?.(item.id);
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-[15vh]"
      style={{ background: 'rgba(15, 29, 74, 0.4)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mx-4 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200"
        style={{
          background: 'rgba(255, 255, 255, 0.98)',
          border: '1px solid var(--tassir-glass-border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="p-4 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="flex-1 bg-transparent border-0 outline-none text-base"
              style={{ color: 'var(--tassir-navy)' }}
            />
            <div 
              className="flex items-center gap-1 px-2 py-1 rounded text-xs"
              style={{ 
                background: 'rgba(15, 29, 74, 0.08)',
                color: 'var(--tassir-text-muted)',
                fontWeight: 500,
              }}
            >
              <Command className="w-3 h-3" />K
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {/* Recent Items */}
          {!query && recentItemsList.length > 0 && (
            <div className="p-2">
              <div 
                className="px-3 py-2 text-xs uppercase tracking-wider"
                style={{ 
                  color: 'var(--tassir-text-muted)',
                  fontWeight: 600,
                }}
              >
                <Clock className="w-3 h-3 inline mr-2" />
                Recent
              </div>
              {recentItemsList.map((item, index) => {
                const Icon = item.icon || FileText;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="w-full px-3 py-2.5 flex items-center gap-3 rounded-lg text-left transition-colors"
                    style={{
                      background: selectedIndex === index ? 'rgba(15, 29, 74, 0.08)' : 'transparent',
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
                    <div className="flex-1 min-w-0">
                      <div 
                        className="text-sm truncate"
                        style={{ 
                          color: 'var(--tassir-navy)',
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </div>
                      {item.description && (
                        <div 
                          className="text-xs truncate"
                          style={{ color: 'var(--tassir-text-muted)' }}
                        >
                          {item.description}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Grouped Items */}
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category} className="p-2">
              <div 
                className="px-3 py-2 text-xs uppercase tracking-wider"
                style={{ 
                  color: 'var(--tassir-text-muted)',
                  fontWeight: 600,
                }}
              >
                {category}
              </div>
              {categoryItems.map((item, index) => {
                const globalIndex = filteredItems.indexOf(item);
                const Icon = item.icon || FileText;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(globalIndex)}
                    className="w-full px-3 py-2.5 flex items-center gap-3 rounded-lg text-left transition-colors"
                    style={{
                      background: selectedIndex === globalIndex ? 'rgba(15, 29, 74, 0.08)' : 'transparent',
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
                    <div className="flex-1 min-w-0">
                      <div 
                        className="text-sm truncate"
                        style={{ 
                          color: 'var(--tassir-navy)',
                          fontWeight: 500,
                        }}
                      >
                        {item.label}
                      </div>
                      {item.description && (
                        <div 
                          className="text-xs truncate"
                          style={{ color: 'var(--tassir-text-muted)' }}
                        >
                          {item.description}
                        </div>
                      )}
                    </div>
                    {item.shortcut && (
                      <div 
                        className="px-2 py-1 rounded text-xs"
                        style={{ 
                          background: 'rgba(15, 29, 74, 0.08)',
                          color: 'var(--tassir-text-muted)',
                          fontWeight: 500,
                        }}
                      >
                        {item.shortcut}
                      </div>
                    )}
                    <ArrowRight 
                      className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: 'var(--tassir-text-muted)' }} 
                    />
                  </button>
                );
              })}
            </div>
          ))}

          {/* No Results */}
          {filteredItems.length === 0 && (
            <div className="p-8 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <div 
                className="text-sm mb-2"
                style={{ 
                  color: 'var(--tassir-navy)',
                  fontWeight: 600,
                }}
              >
                No results found
              </div>
              <div 
                className="text-xs"
                style={{ color: 'var(--tassir-text-muted)' }}
              >
                Try searching with different keywords
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div 
          className="px-4 py-3 border-t flex items-center justify-between"
          style={{ 
            borderColor: 'var(--tassir-glass-border)',
            background: 'rgba(15, 29, 74, 0.02)',
          }}
        >
          <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
