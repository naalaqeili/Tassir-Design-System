# Tassir Enterprise Advanced Components

A comprehensive suite of enterprise-grade components designed for mission-critical, government, and high-stakes applications. Built with the Tassir design system featuring glassmorphism, deep navy, and professional aesthetics.

---

## 🎯 Components Overview

### 1. **DataTable** - Advanced Data Grid
Professional data table with sorting, filtering, search, pagination, and bulk actions.

**Features:**
- ✅ Column sorting (ascending/descending)
- ✅ Global search across all fields
- ✅ Row selection (single/multiple)
- ✅ Custom cell rendering
- ✅ Action menus per row
- ✅ Export functionality
- ✅ Pagination controls
- ✅ Responsive design

**Usage:**
```tsx
<DataTable
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <Badge>{value}</Badge>
    }
  ]}
  data={users}
  actions={[
    { label: 'View', icon: Eye, onClick: (row) => {} },
    { label: 'Delete', icon: Trash2, onClick: (row) => {}, variant: 'danger' }
  ]}
  searchable
  selectable
  onSelectionChange={(rows) => console.log(rows)}
  pagination={{
    pageSize: 10,
    currentPage: 1,
    totalPages: 5,
    onPageChange: (page) => {}
  }}
/>
```

---

### 2. **CommandPalette** - Quick Actions & Search
Keyboard-driven command interface (⌘K / Ctrl+K) for power users.

**Features:**
- ✅ Fuzzy search across commands
- ✅ Keyboard navigation (arrows, enter, escape)
- ✅ Recent commands tracking
- ✅ Category grouping
- ✅ Keyboard shortcuts display
- ✅ Custom icons per command
- ✅ Portal rendering (z-index safe)

**Usage:**
```tsx
<CommandPalette
  items={[
    {
      id: 'dashboard',
      label: 'Go to Dashboard',
      description: 'View main dashboard',
      icon: Home,
      category: 'Navigation',
      keywords: ['home', 'main'],
      onSelect: () => navigate('/dashboard'),
      shortcut: '⌘D'
    }
  ]}
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  placeholder="Type a command..."
/>
```

**Keyboard Shortcuts:**
- `⌘K` / `Ctrl+K` - Open/close palette
- `↑` / `↓` - Navigate items
- `Enter` - Execute command
- `Esc` - Close palette

---

### 3. **MultiStepWizard** - Guided Workflows
Step-by-step process with validation, progress tracking, and navigation.

**Features:**
- ✅ Visual progress indicator
- ✅ Step validation
- ✅ Forward/backward navigation
- ✅ Clickable completed steps
- ✅ Custom icons per step
- ✅ Error handling
- ✅ Async validation support

**Usage:**
```tsx
<MultiStepWizard
  steps={[
    {
      id: 'basic',
      title: 'Basic Info',
      description: 'Enter details',
      icon: FileText,
      content: <YourFormComponent />,
      validate: async () => {
        // Return true if valid
        return form.isValid();
      }
    }
  ]}
  onComplete={() => console.log('Done!')}
  onCancel={() => console.log('Cancelled')}
  completedSteps={['basic']}
/>
```

---

### 4. **Timeline** - Activity Feed
Visual timeline of events with user attribution and metadata.

**Features:**
- ✅ Default and compact variants
- ✅ Event type indicators (success, error, warning, info)
- ✅ User avatars
- ✅ Relative timestamps ("2h ago")
- ✅ Metadata display
- ✅ Glassmorphism cards

**Usage:**
```tsx
<Timeline
  events={[
    {
      id: '1',
      timestamp: new Date(),
      title: 'Project Created',
      description: 'New project initialized',
      user: { name: 'Sarah Mitchell', avatar: 'url' },
      type: 'success',
      metadata: { 'Project ID': 'PRJ-001' }
    }
  ]}
  variant="default" // or "compact"
  showRelativeTime
/>
```

---

### 5. **KanbanBoard** - Task Management
Drag-and-drop board for visual workflow management.

**Features:**
- ✅ Drag-and-drop between columns
- ✅ Priority indicators (critical, high, medium, low)
- ✅ Assignee avatars
- ✅ Tags/labels
- ✅ Column limits (WIP limits)
- ✅ Add card buttons
- ✅ Card click handlers

**Usage:**
```tsx
<KanbanBoard
  columns={[
    {
      id: 'todo',
      title: 'To Do',
      cards: [
        {
          id: '1',
          title: 'Security Audit',
          description: 'Complete audit',
          priority: 'high',
          assignee: { name: 'John Doe' },
          tags: ['Security', 'Urgent']
        }
      ],
      limit: 5 // WIP limit
    }
  ]}
  onCardMove={(cardId, from, to) => {}}
  onCardClick={(card) => {}}
  onAddCard={(columnId) => {}}
/>
```

---

### 6. **FileUpload** - Drag & Drop Upload
Modern file upload with progress tracking and validation.

**Features:**
- ✅ Drag-and-drop zone
- ✅ Multiple file support
- ✅ File size validation
- ✅ Upload progress bars
- ✅ File type filtering
- ✅ Preview thumbnails
- ✅ Error handling
- ✅ Remove files

**Usage:**
```tsx
<FileUpload
  accept=".pdf,.docx"
  multiple
  maxSize={10} // MB
  maxFiles={5}
  onUpload={async (files) => {
    // Upload logic
    await uploadToServer(files);
  }}
  onFileRemove={(fileId) => {}}
/>
```

---

### 7. **NotificationCenter** - Alert Management
Centralized notification inbox with read/unread tracking.

**Features:**
- ✅ Unread badge counter
- ✅ Type indicators (info, success, warning, error)
- ✅ Mark as read
- ✅ Clear individual/all
- ✅ Action buttons
- ✅ Relative timestamps
- ✅ Portal rendering

**Usage:**
```tsx
<NotificationCenter
  notifications={[
    {
      id: '1',
      type: 'success',
      title: 'Report Complete',
      message: 'Your report is ready',
      timestamp: new Date(),
      read: false,
      actionLabel: 'View',
      onAction: () => {}
    }
  ]}
  onMarkAsRead={(id) => {}}
  onMarkAllAsRead={() => {}}
  onClear={(id) => {}}
  onClearAll={() => {}}
/>
```

---

### 8. **TreeView** - Hierarchical Navigation
Collapsible tree structure for nested data.

**Features:**
- ✅ Expand/collapse nodes
- ✅ Custom icons per node
- ✅ Selection highlighting
- ✅ Metadata badges (counts)
- ✅ Deep nesting support
- ✅ Click handlers

**Usage:**
```tsx
<TreeView
  data={[
    {
      id: '1',
      label: 'Documents',
      icon: Folder,
      children: [
        { id: '1-1', label: 'Report.pdf', icon: File }
      ],
      metadata: { count: 5 }
    }
  ]}
  onNodeClick={(node) => {}}
  onNodeExpand={(node) => {}}
  defaultExpanded={['1']}
  selectedNodeId="1-1"
/>
```

---

### 9. **AdvancedFilterPanel** - Dynamic Filters
Collapsible filter panel with multiple field types.

**Features:**
- ✅ Text, select, date, boolean fields
- ✅ Active filter chips
- ✅ Clear individual/all filters
- ✅ Expand/collapse panel
- ✅ Filter count badge
- ✅ Responsive grid layout

**Usage:**
```tsx
<AdvancedFilterPanel
  fields={[
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' }
      ]
    },
    {
      id: 'search',
      label: 'Search',
      type: 'text',
      placeholder: 'Search...'
    }
  ]}
  activeFilters={[
    { fieldId: 'status', value: 'active' }
  ]}
  onFiltersChange={(filters) => {}}
  onReset={() => {}}
/>
```

---

## 🎨 Design System Integration

All components follow the Tassir design system:

### Colors
- **Navy:** `var(--tassir-navy)` - #0F1D4A (Primary)
- **Orange:** `var(--tassir-orange)` - #FF8329 (Accents)
- **Purple:** `var(--tassir-purple)` - #4200A6 (AI Features)
- **Background:** `var(--tassir-background)` - #F7F9FF

### Glassmorphism
- Semi-transparent backgrounds
- `backdrop-filter: blur(12px)`
- Subtle borders with `var(--tassir-glass-border)`

### Typography
- Uses system font tokens
- Professional hierarchy
- Responsive sizing

---

## 📦 Installation & Import

```tsx
import {
  DataTable,
  CommandPalette,
  MultiStepWizard,
  Timeline,
  KanbanBoard,
  FileUpload,
  NotificationCenter,
  TreeView,
  AdvancedFilterPanel
} from './components/enterprise';
```

---

## 🚀 Live Demo

Visit `/enterprise-components` to see all components in action with interactive examples.

---

## 🔒 Security & Compliance

These components are designed for:
- ✅ Government agencies
- ✅ Healthcare systems
- ✅ Financial institutions
- ✅ Mission-critical operations

**Accessibility:**
- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support
- Focus management

**Performance:**
- Optimized re-renders
- Virtual scrolling (where applicable)
- Lazy loading
- Memoization

---

## 💡 Best Practices

1. **Data Table:** Use pagination for large datasets (>100 rows)
2. **Command Palette:** Limit to 50-100 commands for best performance
3. **Wizard:** Keep steps to 3-7 for optimal UX
4. **Timeline:** Load incrementally for long histories
5. **Kanban:** Enforce WIP limits for productivity
6. **File Upload:** Set reasonable size/count limits
7. **Notifications:** Auto-dismiss after user action
8. **TreeView:** Lazy-load deep hierarchies
9. **Filters:** Save user preferences

---

## 🤝 Support

For questions or issues with enterprise components, contact the Tassir development team.
