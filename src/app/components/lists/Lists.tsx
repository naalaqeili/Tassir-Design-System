import React, { useState } from 'react';
import { 
  Circle, 
  Check, 
  ChevronRight, 
  ExternalLink,
  Clock,
  User,
  Hash,
  Tag,
  ChevronDown,
  Image,
  Video,
  Link as LinkIcon
} from 'lucide-react';

// Basic List Components (301-304)
export function BulletedList({ 
  items,
  className = '' 
}: { 
  items: Array<string | React.ReactNode>;
  className?: string;
}) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <li 
          key={index}
          className="flex items-start gap-3"
        >
          <Circle 
            className="w-2 h-2 mt-2 flex-shrink-0"
            style={{ color: 'var(--tassir-navy)', fill: 'var(--tassir-navy)' }}
          />
          <span style={{ color: 'var(--tassir-text-primary)' }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({ 
  items,
  className = '' 
}: { 
  items: Array<string | React.ReactNode>;
  className?: string;
}) {
  return (
    <ol className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <li 
          key={index}
          className="flex items-start gap-3"
        >
          <span 
            className="text-sm font-medium flex-shrink-0 mt-0.5"
            style={{ color: 'var(--tassir-navy)' }}
          >
            {index + 1}.
          </span>
          <span style={{ color: 'var(--tassir-text-primary)' }}>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function NestedList({ 
  items,
  className = '' 
}: { 
  items: Array<{
    text: string | React.ReactNode;
    children?: Array<string | React.ReactNode>;
  }>;
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, index) => (
        <li key={index}>
          <div className="flex items-start gap-3">
            <Circle 
              className="w-2 h-2 mt-2 flex-shrink-0"
              style={{ color: 'var(--tassir-navy)', fill: 'var(--tassir-navy)' }}
            />
            <div className="flex-1">
              <div style={{ color: 'var(--tassir-text-primary)' }}>{item.text}</div>
              {item.children && (
                <ul className="mt-2 space-y-2 ml-4">
                  {item.children.map((child, childIndex) => (
                    <li key={childIndex} className="flex items-start gap-3">
                      <Circle 
                        className="w-1.5 h-1.5 mt-2 flex-shrink-0"
                        style={{ color: 'var(--tassir-text-secondary)' }}
                      />
                      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        {child}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Checklist({ 
  items,
  onToggle,
  className = '' 
}: { 
  items: Array<{ id: string; text: string; checked: boolean }>;
  onToggle?: (id: string) => void;
  className?: string;
}) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3">
          <button
            onClick={() => onToggle?.(item.id)}
            className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0"
            style={{
              borderColor: item.checked ? 'var(--tassir-success)' : 'var(--tassir-glass-border)',
              background: item.checked ? 'var(--tassir-success)' : 'white'
            }}
          >
            {item.checked && <Check className="w-3 h-3 text-white" />}
          </button>
          <span 
            className={item.checked ? 'line-through' : ''}
            style={{ color: item.checked ? 'var(--tassir-text-muted)' : 'var(--tassir-text-primary)' }}
          >
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Definition List (305)
export function DefinitionList({ 
  items,
  className = '' 
}: { 
  items: Array<{ term: string; definition: string | React.ReactNode }>;
  className?: string;
}) {
  return (
    <dl className={`space-y-4 ${className}`}>
      {items.map((item, index) => (
        <div key={index}>
          <dt className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
            {item.term}
          </dt>
          <dd className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {item.definition}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Inline List (306)
export function InlineList({ 
  items,
  separator = '•',
  className = '' 
}: { 
  items: Array<string | React.ReactNode>;
  separator?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 flex-wrap ${className}`}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span style={{ color: 'var(--tassir-text-secondary)' }}>{item}</span>
          {index < items.length - 1 && (
            <span style={{ color: 'var(--tassir-text-muted)' }}>{separator}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Icon List (307)
export function IconList({ 
  items,
  className = '' 
}: { 
  items: Array<{ icon: React.ReactNode; text: string | React.ReactNode }>;
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <div className="mt-0.5" style={{ color: 'var(--tassir-navy)' }}>
            {item.icon}
          </div>
          <span style={{ color: 'var(--tassir-text-primary)' }}>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

// Timeline List (308)
export function TimelineList({ 
  items,
  className = '' 
}: { 
  items: Array<{
    time: string;
    title: string;
    description?: string;
    status?: 'completed' | 'current' | 'upcoming';
  }>;
  className?: string;
}) {
  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div 
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{
                background: item.status === 'completed' ? 'var(--tassir-success)' :
                           item.status === 'current' ? 'var(--tassir-navy)' :
                           'var(--tassir-section)'
              }}
            />
            {index < items.length - 1 && (
              <div 
                className="w-0.5 flex-1 mt-2"
                style={{ 
                  background: 'var(--tassir-glass-border)',
                  minHeight: '24px'
                }}
              />
            )}
          </div>
          <div className="flex-1 pb-4">
            <div className="text-xs mb-1" style={{ color: 'var(--tassir-text-muted)' }}>
              {item.time}
            </div>
            <h4 className="text-sm mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {item.title}
            </h4>
            {item.description && (
              <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// Activity Feed (309)
export function ActivityFeed({ 
  items,
  className = '' 
}: { 
  items: Array<{
    id: string;
    user: string;
    action: string;
    time: string;
    icon?: React.ReactNode;
  }>;
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <div 
          key={item.id}
          className="flex items-start gap-3 p-3 rounded-lg"
          style={{ background: 'rgba(15, 29, 74, 0.02)' }}
        >
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(15, 29, 74, 0.1)' }}
          >
            {item.icon || <User className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm" style={{ color: 'var(--tassir-text-primary)' }}>
              <strong style={{ color: 'var(--tassir-navy)' }}>{item.user}</strong> {item.action}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              {item.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Comment Thread (310)
export function CommentThread({ 
  comments,
  className = '' 
}: { 
  comments: Array<{
    id: string;
    author: string;
    content: string;
    time: string;
    replies?: Array<{ author: string; content: string; time: string }>;
  }>;
  className?: string;
}) {
  return (
    <div className={`space-y-4 ${className}`}>
      {comments.map((comment) => (
        <div key={comment.id}>
          <div className="flex gap-3">
            <div 
              className="w-8 h-8 rounded-full flex-shrink-0"
              style={{ background: 'var(--tassir-section)' }}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {comment.author}
                </span>
                <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  {comment.time}
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--tassir-text-primary)' }}>
                {comment.content}
              </p>
              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-3 ml-6 space-y-3">
                  {comment.replies.map((reply, index) => (
                    <div key={index} className="flex gap-3">
                      <div 
                        className="w-6 h-6 rounded-full flex-shrink-0"
                        style={{ background: 'var(--tassir-section)' }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                            {reply.author}
                          </span>
                          <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                            {reply.time}
                          </span>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--tassir-text-primary)' }}>
                          {reply.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Text Elements (311-314)
export function Mention({ username, className = '' }: { username: string; className?: string }) {
  return (
    <span 
      className={`inline-flex items-center gap-1 px-1 rounded ${className}`}
      style={{ 
        background: 'rgba(15, 29, 74, 0.08)',
        color: 'var(--tassir-navy)',
        fontWeight: 500
      }}
    >
      @{username}
    </span>
  );
}

export function Hashtag({ tag, className = '' }: { tag: string; className?: string }) {
  return (
    <span 
      className={`inline-flex items-center gap-1 ${className}`}
      style={{ 
        color: 'var(--tassir-info)',
        fontWeight: 500
      }}
    >
      #{tag}
    </span>
  );
}

export function TagText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span 
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs ${className}`}
      style={{ 
        background: 'rgba(15, 29, 74, 0.08)',
        color: 'var(--tassir-navy)'
      }}
    >
      <Tag className="w-3 h-3" />
      {children}
    </span>
  );
}

export function ChipText({ 
  children, 
  onRemove,
  className = '' 
}: { 
  children: React.ReactNode;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <span 
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${className}`}
      style={{ 
        background: 'var(--tassir-section)',
        color: 'var(--tassir-navy)'
      }}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          style={{ color: 'var(--tassir-text-muted)' }}
        >
          ×
        </button>
      )}
    </span>
  );
}

// Badge Text (315)
export function BadgeText({ 
  children,
  variant = 'default',
  className = '' 
}: { 
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  className?: string;
}) {
  const colors = {
    default: { bg: 'rgba(15, 29, 74, 0.1)', color: 'var(--tassir-navy)' },
    success: { bg: 'rgba(34, 197, 94, 0.15)', color: 'var(--tassir-success)' },
    warning: { bg: 'rgba(255, 131, 41, 0.15)', color: 'var(--tassir-warning)' },
    error: { bg: 'rgba(239, 68, 68, 0.15)', color: 'var(--tassir-error)' },
    info: { bg: 'rgba(59, 130, 246, 0.15)', color: 'var(--tassir-info)' }
  };

  return (
    <span 
      className={`inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full text-xs font-medium ${className}`}
      style={{ 
        background: colors[variant].bg,
        color: colors[variant].color
      }}
    >
      {children}
    </span>
  );
}

// Breadcrumb Text (316)
export function BreadcrumbText({ 
  items,
  className = '' 
}: { 
  items: Array<{ label: string; href?: string }>;
  className?: string;
}) {
  return (
    <nav className={`flex items-center gap-2 text-sm ${className}`}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {item.href ? (
            <a 
              href={item.href}
              className="transition-colors hover:underline"
              style={{ color: 'var(--tassir-text-secondary)' }}
            >
              {item.label}
            </a>
          ) : (
            <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {item.label}
            </span>
          )}
          {index < items.length - 1 && (
            <ChevronRight className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

// Link Components (317-320)
export function Link({ 
  href,
  children,
  external = false,
  disabled = false,
  className = '' 
}: { 
  href: string;
  children: React.ReactNode;
  external?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <a
      href={disabled ? undefined : href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center gap-1 transition-colors ${disabled ? 'cursor-not-allowed opacity-50' : 'hover:underline'} ${className}`}
      style={{ color: disabled ? 'var(--tassir-text-muted)' : 'var(--tassir-navy)' }}
    >
      {children}
      {external && <ExternalLink className="w-3 h-3" />}
    </a>
  );
}

// Expandable Text (321-323)
export function ExpandableText({ 
  children,
  maxLength = 200,
  className = '' 
}: { 
  children: string;
  maxLength?: number;
  className?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const needsTruncation = children.length > maxLength;

  return (
    <div className={className}>
      <p style={{ color: 'var(--tassir-text-primary)' }}>
        {needsTruncation && !isExpanded ? `${children.slice(0, maxLength)}...` : children}
      </p>
      {needsTruncation && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm mt-2 transition-colors"
          style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
        >
          {isExpanded ? 'Read Less' : 'Read More'}
        </button>
      )}
    </div>
  );
}

export function CollapsibleText({ 
  title,
  children,
  defaultExpanded = false,
  className = '' 
}: { 
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className={className}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm transition-colors"
        style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
      >
        <ChevronRight 
          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
        />
        {title}
      </button>
      {isExpanded && (
        <div className="mt-2 ml-6" style={{ color: 'var(--tassir-text-primary)' }}>
          {children}
        </div>
      )}
    </div>
  );
}

// Content Viewers (324-327)
export function RichTextViewer({ 
  content,
  className = '' 
}: { 
  content: string;
  className?: string;
}) {
  return (
    <div 
      className={`prose prose-sm ${className}`}
      style={{ color: 'var(--tassir-text-primary)' }}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

export function MarkdownViewer({ 
  content,
  className = '' 
}: { 
  content: string;
  className?: string;
}) {
  return (
    <div className={`prose prose-sm ${className}`}>
      <pre className="whitespace-pre-wrap" style={{ color: 'var(--tassir-text-primary)' }}>
        {content}
      </pre>
    </div>
  );
}

// Captions (328-330)
export function MediaCaption({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <figcaption className={`text-sm mt-2 ${className}`} style={{ color: 'var(--tassir-text-secondary)' }}>
      {children}
    </figcaption>
  );
}

export function ImageCaption({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-xs mt-2 ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      <Image className="w-3 h-3" />
      {children}
    </div>
  );
}

export function VideoCaption({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-xs mt-2 ${className}`} style={{ color: 'var(--tassir-text-muted)' }}>
      <Video className="w-3 h-3" />
      {children}
    </div>
  );
}

// Empty State & Placeholder (337-338)
export function EmptyContentMessage({ 
  icon: Icon,
  title,
  message,
  className = '' 
}: { 
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  message: string;
  className?: string;
}) {
  return (
    <div className={`text-center py-12 ${className}`}>
      {Icon && <Icon className="w-16 h-16 mx-auto mb-4 opacity-20" />}
      <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
        {title}
      </h4>
      <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        {message}
      </p>
    </div>
  );
}

export function PlaceholderText({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse space-y-2 ${className}`}>
      <div className="h-4 rounded" style={{ background: 'var(--tassir-section)', width: '100%' }} />
      <div className="h-4 rounded" style={{ background: 'var(--tassir-section)', width: '85%' }} />
      <div className="h-4 rounded" style={{ background: 'var(--tassir-section)', width: '70%' }} />
    </div>
  );
}