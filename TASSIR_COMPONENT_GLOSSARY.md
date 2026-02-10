# Tassir Design System - Component Glossary

> **Unified Component Reference for the Tassir Design System**  
> This glossary combines components from the Enterprise UI System and Tassir Design System for use in other projects.

---

## Table of Contents

1. [Foundation Components (UI Primitives)](#foundation-components-ui-primitives)
2. [Form Components](#form-components)
3. [Navigation Components](#navigation-components)
4. [Data Display Components](#data-display-components)
5. [Feedback & Overlay Components](#feedback--overlay-components)
6. [Enterprise Components](#enterprise-components)
7. [Landing Page Components](#landing-page-components)
8. [Layout Components](#layout-components)
9. [Utility Components](#utility-components)
10. [Chart Components](#chart-components)
11. [Integration Guide](#integration-guide)

---

## Foundation Components (UI Primitives)

These are the base-level components built with Radix UI and styled for the Tassir design system.

| Component | File Path | Description | Status |
|-----------|-----------|-------------|--------|
| **Accordion** | `components/ui/accordion.tsx` | Collapsible content panels for showing/hiding sections | ✅ Stable |
| **Alert** | `components/ui/alert.tsx` | Displays important messages with various severity levels | ✅ Stable |
| **AlertDialog** | `components/ui/alert-dialog.tsx` | Modal dialog for critical confirmations requiring user action | ✅ Stable |
| **AspectRatio** | `components/ui/aspect-ratio.tsx` | Maintains consistent aspect ratios for media content | ✅ Stable |
| **Avatar** | `components/ui/avatar.tsx` | User profile images with fallback initials | ✅ Stable |
| **Badge** | `components/ui/badge.tsx` | Small status indicators and labels | ✅ Stable |
| **Breadcrumb** | `components/ui/breadcrumb.tsx` | Navigation path indicator for deep page hierarchies | ✅ Stable |
| **Button** | `components/ui/button.tsx` | Core button component with multiple variants (default, destructive, outline, secondary, ghost, link) | ✅ Stable |
| **Calendar** | `components/ui/calendar.tsx` | Date picker calendar component | ✅ Stable |
| **Card** | `components/ui/card.tsx` | Container for related content with header, content, and footer sections | ✅ Stable |
| **Carousel** | `components/ui/carousel.tsx` | Slideshow component for cycling through content | ✅ Stable |
| **Checkbox** | `components/ui/checkbox.tsx` | Boolean selection control | ✅ Stable |
| **Collapsible** | `components/ui/collapsible.tsx` | Expandable/collapsible content container | ✅ Stable |
| **Command** | `components/ui/command.tsx` | Command menu/palette component for search and commands | ✅ Stable |
| **ContextMenu** | `components/ui/context-menu.tsx` | Right-click context menus | ✅ Stable |
| **Dialog** | `components/ui/dialog.tsx` | Modal dialog windows for user interactions | ✅ Stable |
| **Drawer** | `components/ui/drawer.tsx` | Slide-in panel from screen edges | ✅ Stable |
| **DropdownMenu** | `components/ui/dropdown-menu.tsx` | Dropdown menu for actions and selections | ✅ Stable |
| **Form** | `components/ui/form.tsx` | Form wrapper with validation support (React Hook Form integration) | ✅ Stable |
| **HoverCard** | `components/ui/hover-card.tsx` | Preview card shown on hover | ✅ Stable |
| **Input** | `components/ui/input.tsx` | Text input field | ✅ Stable |
| **InputOTP** | `components/ui/input-otp.tsx` | One-time password input with individual digit slots | ✅ Stable |
| **Label** | `components/ui/label.tsx` | Form field labels with accessibility support | ✅ Stable |
| **Menubar** | `components/ui/menubar.tsx` | Horizontal menu bar with dropdowns | ✅ Stable |
| **NavigationMenu** | `components/ui/navigation-menu.tsx` | Complex navigation with mega-menu support | ✅ Stable |
| **Pagination** | `components/ui/pagination.tsx` | Page navigation controls | ✅ Stable |
| **Popover** | `components/ui/popover.tsx` | Floating content panel triggered by element | ✅ Stable |
| **Progress** | `components/ui/progress.tsx` | Progress bar indicator | ✅ Stable |
| **RadioGroup** | `components/ui/radio-group.tsx` | Single selection from multiple options | ✅ Stable |
| **Resizable** | `components/ui/resizable.tsx` | Resizable panel containers | ✅ Stable |
| **ScrollArea** | `components/ui/scroll-area.tsx` | Custom scrollable container with styled scrollbars | ✅ Stable |
| **Select** | `components/ui/select.tsx` | Dropdown selection component | ✅ Stable |
| **Separator** | `components/ui/separator.tsx` | Visual divider between content | ✅ Stable |
| **Sheet** | `components/ui/sheet.tsx` | Slide-out panel (alternative to drawer) | ✅ Stable |
| **Sidebar** | `components/ui/sidebar.tsx` | Application sidebar navigation | ✅ Stable |
| **Skeleton** | `components/ui/skeleton.tsx` | Loading placeholder animation | ✅ Stable |
| **Slider** | `components/ui/slider.tsx` | Range input slider | ✅ Stable |
| **Sonner** | `components/ui/sonner.tsx` | Toast notification system | ✅ Stable |
| **Switch** | `components/ui/switch.tsx` | Toggle switch control | ✅ Stable |
| **Table** | `components/ui/table.tsx` | Basic table structure components | ✅ Stable |
| **Tabs** | `components/ui/tabs.tsx` | Tabbed content navigation | ✅ Stable |
| **Textarea** | `components/ui/textarea.tsx` | Multi-line text input | ✅ Stable |
| **Toggle** | `components/ui/toggle.tsx` | Toggle button | ✅ Stable |
| **ToggleGroup** | `components/ui/toggle-group.tsx` | Group of toggle buttons (single/multi select) | ✅ Stable |
| **Tooltip** | `components/ui/tooltip.tsx` | Hover tooltips for additional context | ✅ Stable |

---

## Form Components

### Glassmorphism Form Components (Enterprise UI)

| Component | File Path | Description | Props |
|-----------|-----------|-------------|-------|
| **GlassInput** | `components/GlassInput.tsx` | Text input with glassmorphism styling | `label`, `type`, `placeholder`, `value`, `onChange`, `icon`, `error`, `hint` |
| **GlassTextarea** | `components/GlassInput.tsx` | Multi-line textarea with glassmorphism | `label`, `placeholder`, `value`, `onChange`, `rows` |
| **GlassSelect** | `components/GlassInput.tsx` | Select dropdown with glassmorphism | `label`, `options`, `value`, `onChange` |
| **GlassDropdown** | `components/GlassDropdown.tsx` | Advanced dropdown with search capability | `items`, `selectedValue`, `onSelect`, `placeholder`, `searchable` |

### Form Modules (Enterprise UI)

| Component | File Path | Description |
|-----------|-----------|-------------|
| **BasicInputs** | `components/forms/BasicInputs.tsx` | Collection of basic form input patterns |
| **SelectionInputs** | `components/forms/SelectionInputs.tsx` | Checkbox, radio, and multi-select patterns |
| **SpecialtyInputs** | `components/forms/SpecialtyInputs.tsx` | Date pickers, file uploads, color pickers |
| **FormStructure** | `components/forms/FormStructure.tsx` | Form layout and grouping patterns |
| **FormStates** | `components/forms/FormStates.tsx` | Validation, errors, and loading states |
| **AIAssistedForms** | `components/forms/AIAssistedForms.tsx` | AI-powered form suggestions and auto-fill |

---

## Navigation Components

| Component | File Path | Description | Key Props |
|-----------|-----------|-------------|-----------|
| **Sidebar** | `components/Sidebar.tsx` | Main application navigation sidebar | `collapsed`, `onToggle`, `items` |
| **GlobalNavigation** | `components/navigation/GlobalNavigation.tsx` | Top-level application navigation | `brand`, `links`, `userMenu` |
| **PageNavigation** | `components/navigation/PageNavigation.tsx` | In-page navigation (tabs, breadcrumbs) | `items`, `active` |

---

## Data Display Components

| Component | File Path | Description | Key Props |
|-----------|-----------|-------------|-----------|
| **GlassCard** | `components/GlassCard.tsx` | Glassmorphism card container | `variant` ('default', 'large', 'ai', 'section'), `hover`, `className` |
| **StatCard** | `components/StatCard.tsx` | KPI and statistics display card | `title`, `value`, `change`, `trend`, `icon` |
| **RoleBadge** | `components/RoleBadge.tsx` | User role display badge | `role`, `variant` |
| **Typography** | `components/typography/Typography.tsx` | Text styles and headings | Various text styling props |
| **Lists** | `components/lists/Lists.tsx` | List display patterns | `items`, `variant` |

### Table Components

| Component | File Path | Description |
|-----------|-----------|-------------|
| **TableCore** | `components/tables/TableCore.tsx` | Basic table with standard features |
| **TableAdvanced** | `components/tables/TableAdvanced.tsx` | Advanced table with sorting, filtering |
| **ListsAndLogs** | `components/tables/ListsAndLogs.tsx` | Activity lists and log displays |

---

## Feedback & Overlay Components

| Component | File Path | Description | Key Props |
|-----------|-----------|-------------|-----------|
| **Modal** | `components/Modal.tsx` | Glassmorphism modal dialog | `isOpen`, `onClose`, `title`, `size` ('sm', 'md', 'lg', 'xl'), `primaryAction`, `secondaryAction` |
| **DrillDownPanel** | `components/DrillDownPanel.tsx` | Slide-in detail panel | `isOpen`, `onClose`, `title`, `data` |
| **ErrorBoundary** | `components/ErrorBoundary.tsx` | React error boundary wrapper | `fallback`, `onError` |

---

## Enterprise Components

Advanced components for mission-critical and government applications.

| Component | File Path | Description | Status |
|-----------|-----------|-------------|--------|
| **DataTable** | `components/enterprise/DataTable.tsx` | Full-featured data grid with sorting, filtering, pagination, bulk actions | ✅ Stable |
| **CommandPalette** | `components/enterprise/CommandPalette.tsx` | Keyboard-driven command interface (⌘K / Ctrl+K) | ✅ Stable |
| **MultiStepWizard** | `components/enterprise/MultiStepWizard.tsx` | Step-by-step workflow with validation | ✅ Stable |
| **Timeline** | `components/enterprise/Timeline.tsx` | Chronological event display | ✅ Stable |
| **KanbanBoard** | `components/enterprise/KanbanBoard.tsx` | Drag-and-drop task boards | ✅ Stable |
| **FileUpload** | `components/enterprise/FileUpload.tsx` | File upload with progress tracking | ✅ Stable |
| **NotificationCenter** | `components/enterprise/NotificationCenter.tsx` | Centralized notification management | ✅ Stable |
| **TreeView** | `components/enterprise/TreeView.tsx` | Hierarchical tree structure display | ✅ Stable |
| **AdvancedFilterPanel** | `components/enterprise/AdvancedFilterPanel.tsx` | Complex multi-field filtering interface | ✅ Stable |

### DataTable Usage

```tsx
import { DataTable } from '@/components/enterprise/DataTable';

<DataTable
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'status', label: 'Status', render: (value) => <Badge>{value}</Badge> }
  ]}
  data={users}
  actions={[
    { label: 'View', icon: Eye, onClick: (row) => {} },
    { label: 'Delete', icon: Trash2, onClick: (row) => {}, variant: 'danger' }
  ]}
  searchable
  selectable
  pagination={{ pageSize: 10, currentPage: 1, totalPages: 5 }}
/>
```

### CommandPalette Usage

```tsx
import { CommandPalette } from '@/components/enterprise/CommandPalette';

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
/>
```

### MultiStepWizard Usage

```tsx
import { MultiStepWizard } from '@/components/enterprise/MultiStepWizard';

<MultiStepWizard
  steps={[
    { id: 1, title: 'Basic Info', component: <Step1 /> },
    { id: 2, title: 'Details', component: <Step2 /> },
    { id: 3, title: 'Review', component: <Step3 /> }
  ]}
  onComplete={(data) => handleSubmit(data)}
  onCancel={() => setWizardOpen(false)}
/>
```

---

## Landing Page Components

Unified landing page components for marketing and public-facing pages.

| Component | File Path | Description | Key Props |
|-----------|-----------|-------------|-----------|
| **LandingNav** | `components/landing/LandingNav.tsx` | Sticky navigation bar with mobile menu | `logoText`, `links`, `ctaButton` |
| **LandingHero** | `components/landing/LandingHero.tsx` | Hero section with CTAs and badges | `title`, `subtitle`, `description`, `primaryCTA`, `secondaryCTA`, `aiPowered`, `badge` |
| **LandingFeatures** | `components/landing/LandingFeatures.tsx` | Features grid showcase | `title`, `subtitle`, `features`, `columns` |
| **LandingStats** | `components/landing/LandingStats.tsx` | Statistics and metrics display | `stats`, `title` |
| **LandingTestimonials** | `components/landing/LandingTestimonials.tsx` | Customer testimonials carousel | `testimonials`, `title` |
| **LandingPricing** | `components/landing/LandingPricing.tsx` | Pricing tiers comparison | `tiers`, `billingToggle` |
| **LandingCTA** | `components/landing/LandingCTA.tsx` | Call-to-action section | `title`, `description`, `primaryButton`, `secondaryButton` |
| **LandingFooter** | `components/landing/LandingFooter.tsx` | Footer with links and social | `columns`, `copyright`, `social` |

### Landing Page Example

```tsx
import { 
  LandingNav, 
  LandingHero, 
  LandingFeatures, 
  LandingStats 
} from '@/components/landing';

function LandingPage() {
  return (
    <div className="landing-page">
      <LandingNav 
        logoText="Tassir"
        links={[
          { label: 'Features', onClick: () => scrollTo('features') },
          { label: 'Pricing', onClick: () => scrollTo('pricing') }
        ]}
        ctaButton={{ text: 'Get Started', onClick: handleGetStarted }}
      />
      
      <LandingHero
        title="Enterprise Operations Platform"
        subtitle="Built for Mission-Critical Organizations"
        description="Secure, scalable workflow management..."
        primaryCTA={{ text: 'Start Free Trial', onClick: handleTrial }}
        secondaryCTA={{ text: 'Watch Demo', onClick: handleDemo }}
        aiPowered={true}
        badge="FedRAMP Authorized"
      />
      
      <LandingFeatures
        title="Core Features"
        features={features}
        columns={3}
      />
    </div>
  );
}
```

---

## Layout Components

| Component | File Path | Description |
|-----------|-----------|-------------|
| **RootLayout** | `layouts/RootLayout.tsx` | Main application shell with sidebar and header |
| **Cards** | `components/containers/Cards.tsx` | Card layout patterns |
| **Panels** | `components/containers/Panels.tsx` | Panel layout patterns |

---

## Utility Components

| Component | File Path | Description | Key Props |
|-----------|-----------|-------------|-----------|
| **TassirButton** | `components/TassirButton.tsx` | Primary Tassir-styled button | `variant` ('primary', 'secondary', 'accent', 'ghost', 'ai'), `size` ('sm', 'md', 'lg') |
| **ThemeToggle** | `components/ThemeToggle.tsx` | Dark/light mode toggle | `onChange` |
| **QuickActions** | `components/QuickActions.tsx` | Quick action buttons panel | `actions` |
| **ChatAgent** | `components/ChatAgent.tsx` | AI chat interface | `onMessage`, `placeholder` |
| **ImageWithFallback** | `components/figma/ImageWithFallback.tsx` | Image with fallback support | `src`, `fallback`, `alt` |

### TassirButton Variants

```tsx
import { TassirButton } from '@/components/TassirButton';

<TassirButton variant="primary">Primary Action</TassirButton>
<TassirButton variant="secondary">Secondary</TassirButton>
<TassirButton variant="accent">Accent</TassirButton>
<TassirButton variant="ghost">Ghost</TassirButton>
<TassirButton variant="ai">AI Powered</TassirButton>
```

---

## Chart Components

| Component | File Path | Description |
|-----------|-----------|-------------|
| **Chart** | `components/ui/chart.tsx` | Chart wrapper with Recharts integration |

Charts are built using Recharts with Tassir design system theming. See the `ChartsVisualization.tsx` and `ChartsPage.tsx` for implementation examples.

---

## Action Components

| Component | File Path | Description |
|-----------|-----------|-------------|
| **Buttons** | `components/actions/Buttons.tsx` | Button patterns and variations |
| **ActionMenus** | `components/actions/ActionMenus.tsx` | Action menu patterns |
| **ActionUtilities** | `components/actions/ActionUtilities.tsx` | Utility action components |

---

## Integration Guide

### Installing in a New Project

1. **Copy the UI components folder** (`components/ui/`) to your project
2. **Copy the Tassir components** you need from `components/`
3. **Include the CSS variables** from `styles/theme.css`
4. **Install dependencies**:

```bash
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip class-variance-authority clsx tailwind-merge lucide-react
```

### Required CSS Variables

```css
:root {
  /* Tassir Color Palette */
  --tassir-navy: #0a1628;
  --tassir-deep-navy: #061120;
  --tassir-slate: #1a2a4a;
  --tassir-blue: #3b82f6;
  --tassir-cyan: #22d3ee;
  --tassir-gold: #fbbf24;
  --tassir-purple: #8b5cf6;
  --tassir-green: #22c55e;
  --tassir-red: #ef4444;
  
  /* Glass Effects */
  --tassir-glass-bg: rgba(255, 255, 255, 0.08);
  --tassir-glass-border: rgba(255, 255, 255, 0.12);
  --tassir-glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
```

### Import Path Aliases

Configure your bundler (Vite/Webpack) to use the `@/` alias:

```typescript
// vite.config.ts
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

### Component Import Example

```tsx
// Import foundation components
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';

// Import Tassir-specific components
import { GlassCard } from '@/components/GlassCard';
import { TassirButton } from '@/components/TassirButton';
import { Modal } from '@/components/Modal';

// Import enterprise components
import { DataTable } from '@/components/enterprise/DataTable';
import { CommandPalette } from '@/components/enterprise/CommandPalette';

// Import landing components
import { LandingHero, LandingNav } from '@/components/landing';
```

---

## Component Status Legend

| Status | Meaning |
|--------|---------|
| ✅ Stable | Production-ready, fully tested |
| 🔶 Beta | Feature complete, may have minor changes |
| 🔧 Experimental | Under active development |
| 📋 Planned | Not yet implemented |

---

## Source Systems

This glossary combines components from two sources:

1. **Enterprise UI System Design** - Full enterprise application with advanced components
   - Figma: [Enterprise UI System Design](https://www.figma.com/design/eltec94HHeHpxN49ku6HIC/Enterprise-UI-System-Design)

2. **Create Tassir Design System** - Foundation design system
   - Figma: [Create Tassir Design System](https://www.figma.com/design/kSRbfCHfV9BbfZVx73QFX0/Create-Tassir-Design-System)

---

## Quick Reference Card

### Most Used Components

| Use Case | Component | Import |
|----------|-----------|--------|
| Button | `Button` or `TassirButton` | `@/components/ui/button` or `@/components/TassirButton` |
| Card Container | `GlassCard` or `Card` | `@/components/GlassCard` or `@/components/ui/card` |
| Text Input | `GlassInput` or `Input` | `@/components/GlassInput` or `@/components/ui/input` |
| Modal/Dialog | `Modal` or `Dialog` | `@/components/Modal` or `@/components/ui/dialog` |
| Data Table | `DataTable` | `@/components/enterprise/DataTable` |
| Dropdown | `GlassDropdown` or `Select` | `@/components/GlassDropdown` or `@/components/ui/select` |
| Toast | `Sonner` | `@/components/ui/sonner` |
| Sidebar | `Sidebar` | `@/components/Sidebar` or `@/components/ui/sidebar` |

---

*Last Updated: February 2026*  
*Version: 1.0.0*
