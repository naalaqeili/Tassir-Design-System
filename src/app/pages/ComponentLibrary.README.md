# Tassir Component Library Browser

A comprehensive, searchable component library browser for exploring all enterprise-grade components in the Tassir design system.

## Features

### 🔍 Advanced Search
- Full-text search across component names, descriptions, and tags
- Real-time filtering as you type
- Search through all component metadata

### 🗂️ Category Navigation
- Organized into 8 main categories:
  - **All Components** - View all available components
  - **Enterprise** - Advanced business components (DataTable, CommandPalette, etc.)
  - **Forms & Inputs** - Input components with glass morphism styling
  - **Navigation** - Navigation and menu components
  - **Data Display** - Cards, stats, and visualization components
  - **Feedback** - Modals, alerts, and notifications
  - **Surfaces** - Container and surface components
  - **Utilities** - Buttons, badges, and helper components
  - **Landing** - Landing page components

### 👁️ View Modes
- **Grid View** - Card-based layout showing components in a grid
- **List View** - Compact list showing more details at a glance

### 📋 Component Details
- Component name and description
- Status badges (stable, beta, experimental, planned)
- Full tag system for easy discovery
- Direct links to live demos (when available)
- Copy-to-clipboard code snippets
- Usage examples with syntax highlighting

### 🎨 Design System Integration
- Full Tassir glassmorphism styling
- Consistent with enterprise design tokens
- Responsive layout for all screen sizes
- Smooth animations and transitions

## Components Included

### Enterprise Components (9)
- DataTable
- CommandPalette
- MultiStepWizard
- Timeline
- KanbanBoard
- FileUpload
- NotificationCenter
- TreeView
- AdvancedFilterPanel

### Form Components (4)
- GlassInput
- GlassSelect
- GlassTextarea
- GlassDropdown

### Navigation Components (1)
- Sidebar

### Data Display Components (2)
- GlassCard
- StatCard

### Feedback Components (1)
- Modal

### Utility Components (3)
- TassirButton
- RoleBadge
- ChatAgent

### Landing Components (8)
- LandingHero
- LandingNav
- LandingFeatures
- LandingStats
- LandingTestimonials
- LandingPricing
- LandingCTA
- LandingFooter

## Usage

### Accessing the Library
Navigate to `/component-library` or access through:
- User dropdown menu (top right)
- Dashboard quick access card
- Direct URL navigation

### Searching for Components
1. Use the search bar at the top
2. Type component name, description, or tags
3. Results filter in real-time

### Viewing Component Details
1. Click on any component card
2. View full description and tags
3. Copy code snippet with one click
4. Navigate to live demo (if available)

### Filtering by Category
1. Use the sidebar category list
2. Click any category to filter
3. View component count per category

## Code Snippet Format

All code snippets follow this format:

```tsx
import { ComponentName } from '@/components/path';

// Basic usage example
<ComponentName 
  prop1="value1"
  prop2={value2}
/>
```

## Navigation

- **Back to Dashboard** - Top right button
- **Category Sidebar** - Left side navigation
- **Search Bar** - Top of page
- **View Toggle** - Switch between grid and list views

## Technical Details

- Built with React and TypeScript
- Uses React Router for navigation
- Implements responsive design
- Optimized search with useMemo
- Glassmorphism styling throughout
- Full keyboard navigation support

## Future Enhancements

- Live component preview in browser
- Interactive prop editor
- Component variation viewer
- Dark mode toggle
- Export component sets
- Favorite components
- Recent components history
- Component comparison view
