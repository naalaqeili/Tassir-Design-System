import { 
  Shield, 
  Zap, 
  Lock, 
  Globe, 
  Users, 
  BarChart3,
  Workflow,
  Database,
  Brain,
  Clock,
  CheckCircle,
  TrendingUp,
  FileText
} from "lucide-react";
import { LandingNav } from "../components/landing/LandingNav";
import { LandingHero } from "../components/landing/LandingHero";
import { LandingFeatures } from "../components/landing/LandingFeatures";
import { LandingStats } from "../components/landing/LandingStats";
import { LandingTestimonials } from "../components/landing/LandingTestimonials";
import { LandingPricing } from "../components/landing/LandingPricing";
import { LandingCTA } from "../components/landing/LandingCTA";
import { LandingFooter } from "../components/landing/LandingFooter";

export function LandingDemo() {
  // Navigation configuration
  const navLinks = [
    { label: 'Features', onClick: () => console.log('Features') },
    { label: 'Solutions', onClick: () => console.log('Solutions') },
    { label: 'Pricing', onClick: () => console.log('Pricing') },
    { label: 'Resources', onClick: () => console.log('Resources') },
    { label: 'About', onClick: () => console.log('About') },
  ];

  // Features configuration
  const features = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption with SOC 2 Type II compliance and comprehensive audit trails for government-level data protection.',
      highlight: true,
    },
    {
      icon: Brain,
      title: 'AI-Powered Analytics',
      description: 'Intelligent insights and automated decision support powered by advanced machine learning algorithms.',
      aiPowered: true,
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Streamline operations with customizable workflows, approval chains, and process orchestration.',
    },
    {
      icon: Database,
      title: 'Centralized Data Hub',
      description: 'Unified platform for all operational data with real-time synchronization and version control.',
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Granular permission controls with multi-level authentication and complete user management.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Reporting',
      description: 'Customizable dashboards with executive KPIs, operational metrics, and exportable insights.',
    },
  ];

  // Stats configuration
  const stats = [
    { value: '99.9', suffix: '%', label: 'Uptime SLA', icon: CheckCircle },
    { value: '500', suffix: '+', label: 'Enterprise Clients', icon: Users },
    { value: '2M', suffix: '+', label: 'Daily Transactions', icon: TrendingUp },
    { value: '<50', suffix: 'ms', label: 'Response Time', icon: Zap },
  ];

  // Testimonials configuration
  const testimonials = [
    {
      quote: 'Tassir transformed our operational efficiency. The AI-powered insights have reduced our decision-making time by 60% while maintaining complete compliance.',
      author: {
        name: 'Sarah Mitchell',
        role: 'Chief Operations Officer',
        organization: 'Federal Agency',
      },
      rating: 5,
    },
    {
      quote: 'The security features and audit capabilities give us complete confidence. It\'s the only platform that meets our stringent government requirements.',
      author: {
        name: 'Michael Chen',
        role: 'IT Security Director',
        organization: 'State Department',
      },
      rating: 5,
    },
    {
      quote: 'Implementation was seamless and the support team is exceptional. We went from pilot to full deployment in just 6 weeks across 12 departments.',
      author: {
        name: 'Jennifer Rodriguez',
        role: 'Program Manager',
        organization: 'Municipal Government',
      },
      rating: 5,
    },
  ];

  // Pricing configuration
  const pricingPlans = [
    {
      name: 'Professional',
      description: 'For small to medium teams',
      price: {
        amount: '$99',
        period: 'per user/month',
      },
      features: [
        'Up to 50 users',
        'Core workflow automation',
        'Standard security features',
        '24/7 email support',
        'Basic analytics & reporting',
        'Mobile access',
      ],
      cta: {
        text: 'Start Free Trial',
        onClick: () => console.log('Professional plan'),
      },
    },
    {
      name: 'Enterprise',
      description: 'For large organizations',
      price: {
        amount: '$199',
        period: 'per user/month',
      },
      features: [
        'Unlimited users',
        'Advanced AI-powered analytics',
        'Enterprise-grade security',
        'Dedicated account manager',
        'Custom integrations',
        'Priority phone support',
        'Compliance reporting',
      ],
      highlighted: true,
      aiPowered: true,
      cta: {
        text: 'Contact Sales',
        onClick: () => console.log('Enterprise plan'),
      },
    },
    {
      name: 'Government',
      description: 'For federal & state agencies',
      price: {
        amount: 'Custom',
        period: 'pricing',
      },
      features: [
        'FedRAMP authorized',
        'On-premise deployment option',
        'Custom SLA agreements',
        'White-glove onboarding',
        'Advanced audit logging',
        '24/7 dedicated support',
      ],
      cta: {
        text: 'Request Quote',
        onClick: () => console.log('Government plan'),
      },
    },
  ];

  // Footer configuration
  const footerSections = [
    {
      title: 'Product',
      links: [
        { label: 'Features', onClick: () => console.log('Features') },
        { label: 'Integrations', onClick: () => console.log('Integrations') },
        { label: 'Pricing', onClick: () => console.log('Pricing') },
        { label: 'Security', onClick: () => console.log('Security') },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', onClick: () => console.log('Docs') },
        { label: 'API Reference', onClick: () => console.log('API') },
        { label: 'Guides', onClick: () => console.log('Guides') },
        { label: 'Support', onClick: () => console.log('Support') },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', onClick: () => console.log('About') },
        { label: 'Careers', onClick: () => console.log('Careers') },
        { label: 'Contact', onClick: () => console.log('Contact') },
        { label: 'Partners', onClick: () => console.log('Partners') },
      ],
    },
  ];

  return (
    <div style={{ background: 'var(--tassir-background)' }}>
      <LandingNav
        logoText="Tassir"
        links={navLinks}
        ctaButton={{
          text: 'Get Started',
          onClick: () => console.log('Get Started'),
        }}
      />

      <LandingHero
        title="Enterprise Operations Platform"
        subtitle="Built for Government & Mission-Critical Organizations"
        description="Tassir delivers secure, scalable, and intelligent workflow management designed for high-stakes decision-making environments. Trusted by federal agencies and enterprises worldwide."
        primaryCTA={{
          text: 'Start Free Trial',
          onClick: () => console.log('Start trial'),
        }}
        secondaryCTA={{
          text: 'Watch Demo',
          onClick: () => console.log('Watch demo'),
        }}
        aiPowered={true}
        badge="FedRAMP Authorized • SOC 2 Type II Certified"
      />

      <LandingStats
        stats={stats}
        variant="light"
      />

      <LandingFeatures
        title="Built for Mission-Critical Operations"
        subtitle="Everything you need to manage complex workflows with confidence and compliance"
        features={features}
        columns={3}
      />

      <LandingTestimonials
        title="Trusted by Leaders"
        subtitle="See why government agencies and enterprises choose Tassir"
        testimonials={testimonials}
      />

      <LandingPricing
        title="Plans for Every Organization"
        subtitle="Flexible pricing designed to scale with your needs"
        plans={pricingPlans}
      />

      <LandingCTA
        title="Ready to Transform Your Operations?"
        description="Join hundreds of organizations using Tassir to streamline workflows, enhance security, and make data-driven decisions with confidence."
        primaryButton={{
          text: 'Start Your Free Trial',
          onClick: () => console.log('Start trial'),
        }}
        secondaryButton={{
          text: 'Schedule a Demo',
          onClick: () => console.log('Schedule demo'),
        }}
        variant="ai"
      />

      <LandingFooter
        logoText="Tassir"
        description="Enterprise-grade workflow management platform designed for government agencies and mission-critical organizations worldwide."
        sections={footerSections}
        contact={{
          email: 'hello@tassir.io',
          phone: '+1 (555) 123-4567',
          address: 'Washington, D.C., United States',
        }}
        social={{
          linkedin: 'https://linkedin.com',
          twitter: 'https://twitter.com',
          github: 'https://github.com',
        }}
      />
    </div>
  );
}