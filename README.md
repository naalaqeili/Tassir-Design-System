# Tassir Design System - Unified

A comprehensive enterprise UI design system combining the **Enterprise UI System** and **Tassir Design System** into a single unified project.

## Overview

This unified system provides:

- **Enterprise Application** - Full-featured enterprise dashboard with analytics, workflows, and management tools
- **Design System Documentation** - Interactive component showcase and brand guidelines
- **Reusable Component Library** - 70+ components for use in other projects

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── components/           # All reusable components
│   │   ├── ui/              # Foundation UI primitives (48 components)
│   │   ├── enterprise/      # Advanced enterprise components
│   │   ├── landing/         # Landing page components
│   │   ├── forms/           # Form components
│   │   ├── navigation/      # Navigation components
│   │   └── ...
│   ├── layouts/             # Application layouts
│   ├── pages/               # Enterprise application pages
│   │   ├── design-system/   # Design system documentation pages
│   │   └── ...
│   └── routes.ts            # All application routes
├── styles/                  # Global styles & CSS variables
└── main.tsx                 # Application entry point
```

## Routes

### Enterprise Application (`/`)
| Route | Description |
|-------|-------------|
| `/` | Dashboard |
| `/analytics` | Analytics & metrics |
| `/executive` | Executive view |
| `/workflows` | Workflow management |
| `/reports` | Reports |
| `/forms` | Data forms |
| `/projects` | Project manager |
| `/ai` | AI Hub |
| `/charts` | Charts & visualizations |
| `/configuration` | System configuration |
| `/user-management` | User management |
| `/security` | Security center |
| `/audit-trail` | Audit trail |
| `/monitoring` | System monitoring |
| `/components` | Component library browser |

### Design System (`/design-system`)
| Route | Description |
|-------|-------------|
| `/design-system` | Design system home |
| `/design-system/brand-guidelines` | Brand guidelines |
| `/design-system/foundation` | Foundation components |
| `/design-system/forms` | Form components |
| `/design-system/navigation` | Navigation patterns |
| `/design-system/data-display` | Data display components |
| `/design-system/charts` | Chart components |
| `/design-system/ai-components` | AI components |
| `/design-system/communication` | Communication components |
| `/design-system/scheduling` | Scheduling components |
| `/design-system/editors` | Editor components |
| `/design-system/auth` | Authentication patterns |
| `/design-system/notifications` | Notification components |
| `/design-system/enterprise` | Enterprise components |
| `/design-system/landing` | Landing page components |
| `/design-system/templates` | Templates |

### Standalone Pages
| Route | Description |
|-------|-------------|
| `/landing` | Marketing landing page |
| `/landing-demo` | Landing page demo |
| `/login` | Login page |

## Using Components

### Import from UI primitives
```tsx
import { Button, Card, Dialog, Input } from '@/components/ui';
```

### Import Tassir-specific components
```tsx
import { GlassCard, TassirButton, Modal } from '@/components';
```

### Import enterprise components
```tsx
import { DataTable, CommandPalette, MultiStepWizard } from '@/components/enterprise';
```

### Import landing components
```tsx
import { LandingHero, LandingNav, LandingFeatures } from '@/components/landing';
```

## Component Documentation

See [TASSIR_COMPONENT_GLOSSARY.md](./TASSIR_COMPONENT_GLOSSARY.md) for a complete component reference including:
- Component descriptions and status
- Props documentation
- Usage examples
- Integration guide

## Original Sources

This project combines two Figma-based design systems:

1. **Enterprise UI System Design**
   - [Figma Design](https://www.figma.com/design/eltec94HHeHpxN49ku6HIC/Enterprise-UI-System-Design)

2. **Create Tassir Design System**
   - [Figma Design](https://www.figma.com/design/kSRbfCHfV9BbfZVx73QFX0/Create-Tassir-Design-System)

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **Radix UI** - Accessible primitives
- **React Router 7** - Routing
- **Recharts** - Charts
- **Lucide React** - Icons

## License

Private project. See ATTRIBUTIONS.md for third-party licenses.