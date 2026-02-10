import { Link } from "react-router";
import { 
  Sparkles, Zap, Shield, Layout, Palette, Code, 
  CheckCircle2, ArrowRight, Box, FileText, BarChart3, Bot
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Components", value: "700+", icon: Box },
    { label: "Design Tokens", value: "150+", icon: Palette },
    { label: "Pages", value: "15+", icon: Layout },
    { label: "AI Features", value: "25+", icon: Bot },
  ];

  const features = [
    {
      icon: Palette,
      title: "Professional Design Language",
      description: "Conservative, government-grade aesthetics optimized for executive dashboards and mission-critical platforms.",
    },
    {
      icon: Sparkles,
      title: "Controlled Glassmorphism",
      description: "Subtle transparency and blur effects that maintain professionalism while providing visual depth.",
    },
    {
      icon: Shield,
      title: "WCAG 2.1 AA Compliant",
      description: "Full accessibility support with keyboard navigation, ARIA labels, and high contrast modes.",
    },
    {
      icon: Zap,
      title: "Performance Optimized",
      description: "Built for long-session usage with efficient rendering, lazy loading, and optimal asset management.",
    },
    {
      icon: Code,
      title: "TypeScript + Tailwind v4",
      description: "Modern tech stack with CSS custom properties, full type safety, and maintainable architecture.",
    },
    {
      icon: Bot,
      title: "AI-First Components",
      description: "Dedicated purple-branded components for AI features including suggestions, predictions, and confidence indicators.",
    },
  ];

  const quickLinks = [
    { name: "Brand Guidelines", path: "/brand-guidelines", icon: FileText, color: "var(--tassir-navy)" },
    { name: "Foundation", path: "/foundation", icon: Box, color: "var(--tassir-navy)" },
    { name: "Charts & Data Viz", path: "/charts", icon: BarChart3, color: "var(--tassir-orange)" },
    { name: "AI Components", path: "/ai-components", icon: Bot, color: "var(--tassir-purple)" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full tassir-glass mb-4">
          <Sparkles size={16} style={{ color: 'var(--tassir-purple)' }} />
          <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            Enterprise-Grade Design System
          </span>
        </div>
        
        <h1 
          className="text-5xl font-bold mb-4"
          style={{ color: 'var(--tassir-navy)' }}
        >
          Welcome to Tassir
        </h1>
        
        <p 
          className="text-xl max-w-2xl mx-auto"
          style={{ color: 'var(--tassir-text-secondary)' }}
        >
          A comprehensive AI-powered brand identity and template generation system 
          for government agencies, executive platforms, and mission-critical applications.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            to="/brand-guidelines"
            className="px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 hover:shadow-lg"
            style={{ 
              background: 'var(--tassir-navy)',
              color: 'white',
            }}
          >
            View Guidelines
            <ArrowRight size={18} />
          </Link>
          
          <Link
            to="/foundation"
            className="px-6 py-3 rounded-lg font-medium transition-all tassir-glass hover:shadow-lg"
            style={{ color: 'var(--tassir-navy)' }}
          >
            Explore Components
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.label}
              className="tassir-card p-6 text-center space-y-2"
            >
              <Icon 
                size={32} 
                className="mx-auto"
                style={{ color: 'var(--tassir-navy)' }}
              />
              <div 
                className="text-3xl font-bold"
                style={{ color: 'var(--tassir-navy)' }}
              >
                {stat.value}
              </div>
              <div style={{ color: 'var(--tassir-text-secondary)' }}>
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: 'var(--tassir-navy)' }}>
          Key Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title}
                className="tassir-card p-6 space-y-4 hover:shadow-xl transition-shadow"
              >
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--tassir-section)' }}
                >
                  <Icon size={24} style={{ color: 'var(--tassir-navy)' }} />
                </div>
                
                <h3 style={{ color: 'var(--tassir-navy)' }}>
                  {feature.title}
                </h3>
                
                <p style={{ color: 'var(--tassir-text-secondary)' }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Links */}
      <div className="tassir-card p-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--tassir-navy)' }}>
          Quick Start
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className="p-6 rounded-lg transition-all hover:shadow-md flex flex-col items-center text-center gap-3"
                style={{ 
                  background: 'var(--tassir-glass-bg-subtle)',
                  border: '1px solid var(--tassir-glass-border)'
                }}
              >
                <Icon size={32} style={{ color: link.color }} />
                <span className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Brand Promise */}
      <div 
        className="text-center py-12 px-8 rounded-2xl"
        style={{ background: 'var(--tassir-navy)', color: 'white' }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Built for Mission-Critical Systems
        </h2>
        <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
          Tassir is designed for organizations that cannot compromise on quality, consistency, 
          or reliability. Every component is tested for accessibility, performance, and 
          long-session usability.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          {[
            "Government-Grade Security",
            "Executive Dashboard Ready",
            "24/7 Operation Support",
            "Multi-Language Ready",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
