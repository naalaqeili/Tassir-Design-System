# Tassir Design System - Complete Guidelines

## Overview
The Tassir Design System is an enterprise-grade design framework for government, executive, and mission-critical platforms. It features controlled light glassmorphism with a professional, conservative aesthetic optimized for long-session usage and high-stakes decision-making.

---

## Color Palette

### Core Colors
- **Deep Navy** (`#0F1D4A` / `var(--tassir-navy)`) - Primary elements, headings, buttons
- **Near-White** (`#F7F9FF` / `var(--tassir-canvas)`) - Page backgrounds
- **Steel-Blue** (`#E9EEF7` / `var(--tassir-section)`) - Section separation, hover states
- **Warm Orange** (`#FF8329` / `var(--tassir-orange)`) - **USE SPARINGLY** for accents only
- **Deep Purple** (`#4200A6` / `var(--tassir-purple)`) - **RESERVED EXCLUSIVELY FOR AI-POWERED FEATURES**

### Text Colors
- **Primary Text**: `var(--tassir-text-primary)` - #0F1D4A
- **Secondary Text**: `var(--tassir-text-secondary)` - #5A6B8C
- **Muted Text**: `var(--tassir-text-muted)` - #8796B3

### Status Colors
- **Success**: `var(--tassir-success)` - #10B981
- **Error**: `var(--tassir-error)` - #EF4444
- **Warning**: `var(--tassir-warning)` - #F59E0B
- **Info**: `var(--tassir-info)` - #3B82F6

---

## Glassmorphism Effects

### Core Glass Utilities

#### `.glass-panel`
Standard glass panel for cards and containers
```css
background: rgba(255, 255, 255, 0.7);
border: 1px solid rgba(15, 29, 74, 0.1);
box-shadow: 0 4px 24px rgba(15, 29, 74, 0.08);
backdrop-filter: blur(12px);
```

#### `.glass-panel-lg`
Large glass panel with enhanced blur
```css
background: rgba(255, 255, 255, 0.7);
border: 1px solid rgba(15, 29, 74, 0.1);
box-shadow: 0 8px 40px rgba(15, 29, 74, 0.12);
backdrop-filter: blur(16px);
```

#### `.glass-nav`
Navigation-specific glass styling
```css
background: rgba(255, 255, 255, 0.85);
border-bottom: 1px solid rgba(15, 29, 74, 0.1);
backdrop-filter: blur(12px);
```

#### `.glass-card`
Card component with rounded corners
```css
background: rgba(255, 255, 255, 0.7);
border: 1px solid rgba(15, 29, 74, 0.1);
box-shadow: 0 4px 24px rgba(15, 29, 74, 0.08);
backdrop-filter: blur(12px);
border-radius: var(--radius);
```

#### `.glass-card-hover`
Interactive card with hover effects
```css
/* Base same as .glass-card */
transition: all 0.2s ease;

/* On Hover */
box-shadow: 0 8px 40px rgba(15, 29, 74, 0.12);
border-color: rgba(15, 29, 74, 0.15);
transform: translateY(-1px);
```

---

## Input Components

### `.glass-input`
Standard input styling with glassmorphism
```css
background: rgba(255, 255, 255, 0.9);
border: 1px solid rgba(15, 29, 74, 0.1);
backdrop-filter: blur(8px);

/* Focus State */
background: rgba(255, 255, 255, 0.95);
border-color: var(--tassir-navy);
box-shadow: 0 0 0 3px rgba(15, 29, 74, 0.1);
```

**Usage**: Apply to `<input>`, `<select>`, `<textarea>` elements

---

## Button Styles

### `.glass-button`
Primary button with glassmorphism
```css
background: rgba(15, 29, 74, 0.95);
border: 1px solid var(--tassir-navy);
color: white;
backdrop-filter: blur(8px);

/* Hover */
background: var(--tassir-navy);
box-shadow: 0 4px 12px rgba(15, 29, 74, 0.2);
```

### `.accent-button`
Accent button (use sparingly)
```css
background: var(--tassir-orange);
color: white;
border: 1px solid var(--tassir-orange);

/* Hover */
background: #E67422;
box-shadow: 0 4px 12px rgba(255, 131, 41, 0.25);
```

---

## AI-Powered Components

### `.ai-feature`
Container for AI-powered components
```css
background: linear-gradient(135deg, rgba(66, 0, 166, 0.05), rgba(66, 0, 166, 0.02));
border: 1px solid rgba(66, 0, 166, 0.15);
position: relative;

/* Top accent bar */
&::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--tassir-purple), rgba(66, 0, 166, 0.3));
  border-radius: var(--radius) var(--radius) 0 0;
}
```

### `.ai-badge`
Badge for indicating AI features
```css
background: var(--tassir-purple);
color: white;
padding: 0.25rem 0.625rem;
border-radius: calc(var(--radius) - 2px);
font-size: 0.75rem;
font-weight: 500;
text-transform: uppercase;
letter-spacing: 0.05em;
```

**Usage Example**:
```tsx
<div className="ai-badge">AI</div>
```

---

## Accent Elements (Use Sparingly)

### `.accent-primary`
Orange text color
```css
color: var(--tassir-orange);
```

### `.accent-border`
Orange border
```css
border-color: var(--tassir-orange);
```

### `.accent-bg`
Light orange background
```css
background: rgba(255, 131, 41, 0.1);
```

**Important**: Orange accent should be used sparingly for:
- Call-to-action buttons
- Active navigation items
- Important highlights
- Positive trend indicators

---

## Status Indicators

### `.status-success`
```css
background: rgba(16, 185, 129, 0.1);
border: 1px solid rgba(16, 185, 129, 0.3);
color: #059669;
```

### `.status-error`
```css
background: rgba(239, 68, 68, 0.1);
border: 1px solid rgba(239, 68, 68, 0.3);
color: #DC2626;
```

### `.status-warning`
```css
background: rgba(245, 158, 11, 0.1);
border: 1px solid rgba(245, 158, 11, 0.3);
color: #D97706;
```

### `.status-info`
```css
background: rgba(59, 130, 246, 0.1);
border: 1px solid rgba(59, 130, 246, 0.3);
color: #2563EB;
```

---

## Shadows

Professional shadow hierarchy for depth and focus.

### `.shadow-tassir-sm`
```css
box-shadow: 0 2px 8px rgba(15, 29, 74, 0.06);
```

### `.shadow-tassir`
```css
box-shadow: 0 4px 24px rgba(15, 29, 74, 0.08);
```

### `.shadow-tassir-lg`
```css
box-shadow: 0 8px 40px rgba(15, 29, 74, 0.12);
```

### `.shadow-tassir-xl`
```css
box-shadow: 0 12px 48px rgba(15, 29, 74, 0.15);
```

**Usage Guidelines**:
- `sm` - Subtle elevation for list items
- Default - Standard cards and panels
- `lg` - Modals, popovers, dropdowns
- `xl` - Critical overlays, toasts

---

## Dividers and Separators

### `.divider-tassir`
```css
border-color: var(--tassir-glass-border);
```

### `.divider-section`
```css
border-color: var(--tassir-section);
```

---

## Section Styling

### `.glass-section`
For distinct content sections
```css
background: var(--tassir-section);
border: 1px solid var(--tassir-glass-border);
border-radius: var(--radius);
```

---

## Typography

Typography follows a professional, neutral, executive tone.

### Headings
```css
h1 {
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--tassir-navy);
  letter-spacing: -0.02em;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--tassir-navy);
  letter-spacing: -0.01em;
}

h3 {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--tassir-navy);
}

h4 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
  color: var(--tassir-navy);
}
```

### Body Text
```css
label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--tassir-text-secondary);
}

button {
  font-size: 0.9375rem;
  font-weight: 500;
}

input, textarea, select {
  font-size: 0.9375rem;
  font-weight: 400;
}
```

**Font Family**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

---

## Component Usage Examples

### Basic Card
```tsx
<div className="glass-card p-6">
  <h3>Card Title</h3>
  <p className="text-[var(--tassir-text-secondary)]">Content here</p>
</div>
```

### Interactive Card with Hover
```tsx
<GlassCard hover>
  <h4>Clickable Card</h4>
  <p className="text-[var(--tassir-text-secondary)]">Hover to see effect</p>
</GlassCard>
```

### AI-Powered Component
```tsx
<div className="glass-card ai-feature p-6">
  <div className="flex items-center justify-between mb-4">
    <h3>AI Insights</h3>
    <div className="ai-badge">AI</div>
  </div>
  <p className="text-[var(--tassir-text-secondary)]">
    AI-generated recommendations...
  </p>
</div>
```

### Button Variants
```tsx
{/* Primary */}
<TassirButton variant="primary">Save Changes</TassirButton>

{/* Secondary */}
<TassirButton variant="secondary">Cancel</TassirButton>

{/* Accent - Use Sparingly */}
<TassirButton variant="accent">Start Now</TassirButton>

{/* AI Feature */}
<TassirButton variant="ai">Ask AI</TassirButton>

{/* Ghost */}
<TassirButton variant="ghost">More Options</TassirButton>
```

### Input Field
```tsx
<div>
  <label className="block mb-2">Email Address</label>
  <GlassInput 
    type="email" 
    placeholder="Enter your email..."
    className="w-full"
  />
</div>
```

### Status Badge
```tsx
<div className="status-success px-3 py-1 rounded-lg inline-block">
  Active
</div>

<div className="status-error px-3 py-1 rounded-lg inline-block">
  Failed
</div>

<div className="status-warning px-3 py-1 rounded-lg inline-block">
  Pending
</div>

<div className="status-info px-3 py-1 rounded-lg inline-block">
  Processing
</div>
```

---

## Design Principles

### 1. Professional & Conservative
- Avoid flashy animations or excessive color
- Maintain clean, organized layouts
- Use whitespace generously
- Prioritize readability and clarity

### 2. Glassmorphism Guidelines
- **Controlled blur**: Use `blur(8px)` to `blur(16px)` only
- **Subtle transparency**: Keep backgrounds at 70-95% opacity
- **Soft borders**: Use `rgba(15, 29, 74, 0.1)` for borders
- **Layered depth**: Create hierarchy with shadows, not heavy borders

### 3. Color Usage
- **Navy**: Primary color for text, buttons, and key UI elements
- **Orange**: **Sparingly** for CTAs and active states only
- **Purple**: **AI features ONLY** - never for general UI
- **Section Gray**: For subtle backgrounds and divisions
- **Status Colors**: Only for their specific purposes (success, error, etc.)

### 4. Accessibility
- Maintain WCAG AA contrast ratios
- Provide clear focus states
- Use semantic HTML
- Support keyboard navigation
- Include ARIA labels where appropriate

### 5. Long-Session Optimization
- Low-contrast backgrounds reduce eye strain
- Generous spacing prevents cognitive overload
- Clear visual hierarchy guides attention
- Subtle animations avoid distraction
- Consistent patterns reduce mental load

### 6. Enterprise Scale
- Components must work in data-dense environments
- Designs should support 100+ items in lists
- Tables and grids must handle complex data
- Charts and visualizations must be clear at scale
- Forms must support extensive validation and multi-step flows

---

## Common Patterns

### Page Header
```tsx
<div className="flex items-center justify-between mb-6">
  <div>
    <h1>Page Title</h1>
    <p className="text-sm text-[var(--tassir-text-secondary)] mt-2">
      Description of the page content
    </p>
  </div>
  <div className="flex items-center gap-3">
    <TassirButton variant="ghost" size="sm">
      <Filter className="w-4 h-4 mr-2" />
      Filter
    </TassirButton>
    <TassirButton variant="secondary" size="sm">
      <Download className="w-4 h-4 mr-2" />
      Export
    </TassirButton>
    <TassirButton variant="primary" size="sm">
      <Plus className="w-4 h-4 mr-2" />
      Add New
    </TassirButton>
  </div>
</div>
```

### Stats Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <StatCard
    title="Active Users"
    value="1,247"
    change={8.2}
    icon={<Users className="w-5 h-5" />}
  />
  {/* More stat cards... */}
</div>
```

### Data Table Section
```tsx
<div className="glass-card p-6">
  <div className="flex items-center justify-between mb-4">
    <h3>Recent Transactions</h3>
    <TassirButton variant="ghost" size="sm">
      View All
    </TassirButton>
  </div>
  <div className="overflow-x-auto">
    {/* Table content */}
  </div>
</div>
```

---

## Anti-Patterns (Don't Do This)

❌ **Using purple for non-AI features**
```tsx
{/* WRONG */}
<button className="bg-[var(--tassir-purple)]">Submit Form</button>
```

✅ **Correct**
```tsx
<TassirButton variant="primary">Submit Form</TassirButton>
```

---

❌ **Overusing orange accents**
```tsx
{/* WRONG - Too many accent elements */}
<div className="accent-bg p-4 accent-border">
  <h3 className="accent-primary">Title</h3>
  <button className="accent-button">Click</button>
</div>
```

✅ **Correct**
```tsx
<div className="glass-card p-4">
  <h3>Title</h3>
  <TassirButton variant="accent">Click</TassirButton> {/* Only the CTA */}
</div>
```

---

❌ **Inline styles instead of utility classes**
```tsx
{/* WRONG */}
<div style={{ 
  background: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(15, 29, 74, 0.1)'
}}>
  Content
</div>
```

✅ **Correct**
```tsx
<div className="glass-card">
  Content
</div>
```

---

## Quick Reference

| Need | Use This Class |
|------|---------------|
| Standard card | `.glass-card` |
| Interactive card | `.glass-card-hover` or `<GlassCard hover>` |
| Large panel/modal | `.glass-panel-lg` |
| Navigation bar | `.glass-nav` |
| Input field | `.glass-input` or `<GlassInput />` |
| Primary button | `<TassirButton variant="primary">` |
| AI component wrapper | `.ai-feature` |
| AI badge | `.ai-badge` |
| Accent text | `.accent-primary` |
| Success status | `.status-success` |
| Error status | `.status-error` |
| Card shadow | `.shadow-tassir` |
| Modal shadow | `.shadow-tassir-lg` |
| Border divider | `.divider-tassir` |

---

## File Structure

### Theme Files
- `/src/styles/theme.css` - Core Tassir design tokens and utilities
- `/src/styles/fonts.css` - Font imports
- `/src/styles/tailwind.css` - Tailwind configuration
- `/src/styles/index.css` - Main style entry point

### Component Files
- `/src/app/components/GlassCard.tsx` - Reusable glass card component
- `/src/app/components/TassirButton.tsx` - Tassir button variants
- `/src/app/components/GlassInput.tsx` - Input, select, textarea components
- `/src/app/components/StatCard.tsx` - Statistics display card
- `/src/app/components/ChatAgent.tsx` - AI chat interface
- `/src/app/components/RoleBadge.tsx` - Role indicator badges

---

## Version Information
- **Tailwind CSS**: v4.0
- **Design System Version**: 2.0
- **Last Updated**: February 2026

---

## Support
For questions about the Tassir Design System, refer to this document or check component implementations in `/src/app/components/`.
