# Tassir Landing Page Components

A unified, reusable landing page component system designed for multiple Tassir applications. Built with enterprise-grade design, glassmorphism aesthetics, and full Tassir brand compliance.

## Components Overview

### 1. **LandingNav** - Navigation Bar
Sticky navigation with mobile menu support.

```tsx
<LandingNav
  logoText="Tassir"
  links={[
    { label: 'Features', onClick: () => {} },
    { label: 'Pricing', onClick: () => {} },
  ]}
  ctaButton={{
    text: 'Get Started',
    onClick: () => {},
  }}
/>
```

**Props:**
- `logo?`: Custom logo React node
- `logoText?`: Text logo (default: "Tassir")
- `links`: Array of navigation links
- `ctaButton?`: Optional CTA button config

---

### 2. **LandingHero** - Hero Section
Main headline with CTAs and trust badges.

```tsx
<LandingHero
  title="Enterprise Operations Platform"
  subtitle="Built for Mission-Critical Organizations"
  description="Secure, scalable workflow management..."
  primaryCTA={{
    text: 'Start Free Trial',
    onClick: () => {},
  }}
  secondaryCTA={{
    text: 'Watch Demo',
    onClick: () => {},
  }}
  aiPowered={true}
  badge="FedRAMP Authorized"
/>
```

**Props:**
- `title`: Main heading
- `subtitle`: Secondary heading
- `description`: Supporting text
- `primaryCTA`: Primary button config
- `secondaryCTA?`: Optional secondary button
- `aiPowered?`: Shows AI badge and styling
- `badge?`: Trust indicator badge text

---

### 3. **LandingFeatures** - Features Grid
Showcase product capabilities with icons.

```tsx
<LandingFeatures
  title="Core Features"
  subtitle="Everything you need"
  features={[
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption...',
      highlight: true,
      aiPowered: false,
    },
  ]}
  columns={3}
/>
```

**Props:**
- `title`: Section heading
- `subtitle?`: Optional description
- `features`: Array of feature objects
- `columns?`: Grid columns (2, 3, or 4)

**Feature Object:**
- `icon`: Lucide icon component
- `title`: Feature name
- `description`: Feature description
- `highlight?`: Gradient background
- `aiPowered?`: Shows AI badge

---

### 4. **LandingStats** - Statistics Section
Display key metrics and achievements.

```tsx
<LandingStats
  title="Trusted Worldwide"
  stats={[
    { value: '99.9', suffix: '%', label: 'Uptime', icon: CheckCircle },
    { value: '500', suffix: '+', label: 'Clients', icon: Users },
  ]}
  variant="light"
/>
```

**Props:**
- `title?`: Optional heading
- `stats`: Array of stat objects
- `variant?`: 'light' or 'dark' theme

**Stat Object:**
- `value`: Number/text to display
- `label`: Description
- `icon?`: Optional icon
- `suffix?`: Text after value (%, +, etc.)

---

### 5. **LandingTestimonials** - Customer Testimonials
Social proof with ratings and avatars.

```tsx
<LandingTestimonials
  title="Trusted by Leaders"
  subtitle="What our customers say"
  testimonials={[
    {
      quote: "Transformed our operations...",
      author: {
        name: 'Sarah Mitchell',
        role: 'COO',
        organization: 'Federal Agency',
        avatar: 'https://...',
      },
      rating: 5,
    },
  ]}
/>
```

**Props:**
- `title`: Section heading
- `subtitle?`: Optional description
- `testimonials`: Array of testimonial objects

**Testimonial Object:**
- `quote`: Customer quote
- `author`: Name, role, organization, avatar
- `rating?`: Star rating (1-5)

---

### 6. **LandingPricing** - Pricing Plans
Flexible pricing cards with features lists.

```tsx
<LandingPricing
  title="Pricing Plans"
  subtitle="Choose your plan"
  plans={[
    {
      name: 'Enterprise',
      description: 'For large organizations',
      price: { amount: '$199', period: 'per user/month' },
      features: ['Unlimited users', 'AI analytics', '24/7 support'],
      highlighted: true,
      aiPowered: true,
      cta: {
        text: 'Contact Sales',
        onClick: () => {},
      },
    },
  ]}
/>
```

**Props:**
- `title`: Section heading
- `subtitle?`: Optional description
- `plans`: Array of pricing plan objects

**Plan Object:**
- `name`: Plan name
- `description`: Brief description
- `price`: { amount, period }
- `features`: Array of feature strings
- `highlighted?`: Emphasize this plan
- `aiPowered?`: Shows AI badge
- `cta`: Button configuration

---

### 7. **LandingCTA** - Call-to-Action Section
Final conversion section with gradient background.

```tsx
<LandingCTA
  title="Ready to Get Started?"
  description="Join hundreds of organizations..."
  primaryButton={{
    text: 'Start Free Trial',
    onClick: () => {},
  }}
  secondaryButton={{
    text: 'Schedule Demo',
    onClick: () => {},
  }}
  variant="ai"
/>
```

**Props:**
- `title`: Heading
- `description`: Supporting text
- `primaryButton`: Button config
- `secondaryButton?`: Optional second button
- `variant?`: 'default', 'gradient', or 'ai'

---

### 8. **LandingFooter** - Footer Section
Comprehensive footer with links and contact info.

```tsx
<LandingFooter
  logoText="Tassir"
  description="Enterprise platform..."
  sections={[
    {
      title: 'Product',
      links: [
        { label: 'Features', onClick: () => {} },
        { label: 'Pricing', onClick: () => {} },
      ],
    },
  ]}
  contact={{
    email: 'hello@tassir.io',
    phone: '+1 (555) 123-4567',
    address: 'Washington, D.C.',
  }}
  social={{
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
  }}
/>
```

**Props:**
- `logo?`: Custom logo
- `logoText?`: Text logo
- `description?`: Company description
- `sections`: Footer link sections
- `contact?`: Contact information
- `social?`: Social media links
- `copyright?`: Custom copyright text

---

## Quick Start Example

```tsx
import {
  LandingNav,
  LandingHero,
  LandingFeatures,
  LandingStats,
  LandingTestimonials,
  LandingPricing,
  LandingCTA,
  LandingFooter,
} from './components/landing';
import { Shield, Zap, Users } from 'lucide-react';

export function MyLanding() {
  return (
    <div>
      <LandingNav
        logoText="My App"
        links={[{ label: 'Features', onClick: () => {} }]}
        ctaButton={{ text: 'Sign Up', onClick: () => {} }}
      />

      <LandingHero
        title="Welcome to My App"
        subtitle="The best solution"
        description="Build amazing things..."
        primaryCTA={{ text: 'Get Started', onClick: () => {} }}
      />

      <LandingFeatures
        title="Features"
        features={[
          { icon: Shield, title: 'Secure', description: 'Enterprise security' },
          { icon: Zap, title: 'Fast', description: 'Lightning fast' },
        ]}
      />

      <LandingCTA
        title="Ready to start?"
        description="Join us today"
        primaryButton={{ text: 'Sign Up', onClick: () => {} }}
        variant="gradient"
      />

      <LandingFooter
        logoText="My App"
        sections={[]}
      />
    </div>
  );
}
```

## Design System

All components follow the Tassir design system:

- **Colors:**
  - Navy: `var(--tassir-navy)` - #0F1D4A
  - Orange: `var(--tassir-orange)` - #FF8329
  - Purple (AI): `var(--tassir-purple)` - #4200A6
  - Background: `var(--tassir-background)` - #F7F9FF

- **Glassmorphism:** 
  - Semi-transparent backgrounds
  - Backdrop blur effects
  - Subtle borders

- **Typography:**
  - Uses system design tokens
  - Responsive text sizing
  - Professional hierarchy

## Customization

Each component accepts `className` and `style` props for custom styling while maintaining design consistency.

## View Demo

Visit `/landing-demo` to see all components in action.
