import { Link } from "react-router";
import { TassirButton } from "../components/TassirButton";
import { GlassCard } from "../components/GlassCard";
import logoImage from "figma:asset/cc353088e524d0606e03e15674b95bdbc7d52e7b.png";
import { 
  Sparkles, 
  Shield, 
  Zap, 
  Brain,
  Lock,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  BarChart3,
  GitBranch,
  FileText
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Intelligence",
    description: "Advanced analytics and predictive insights powered by machine learning for strategic decision-making.",
    color: 'var(--tassir-purple)',
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Government-grade security protocols with multi-factor authentication and audit logging.",
    color: 'var(--tassir-navy)',
  },
  {
    icon: Zap,
    title: "Real-Time Operations",
    description: "Live monitoring and instant alerts for mission-critical workflows and processes.",
    color: 'var(--tassir-orange)',
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Comprehensive reporting and data visualization for operational excellence.",
    color: 'var(--tassir-info)',
  },
  {
    icon: GitBranch,
    title: "Workflow Automation",
    description: "Streamline complex processes with intelligent automation and approval chains.",
    color: 'var(--tassir-navy)',
  },
  {
    icon: FileText,
    title: "Document Management",
    description: "Centralized repository with version control and compliance tracking.",
    color: 'var(--tassir-purple)',
  },
];

const useCases = [
  {
    role: "Executive Leadership",
    description: "Strategic oversight with high-level KPIs and organizational health metrics",
    icon: TrendingUp,
  },
  {
    role: "Operations Management",
    description: "Real-time workflow monitoring and resource allocation optimization",
    icon: Users,
  },
  {
    role: "Compliance Officers",
    description: "Audit trails, regulatory reporting, and risk assessment dashboards",
    icon: Lock,
  },
];

const stats = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "< 100ms", label: "Response Time" },
  { value: "256-bit", label: "Encryption" },
  { value: "24/7", label: "Support" },
];

export function Landing() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--tassir-canvas)' }}>
      {/* Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Tassir Logo" 
                className="h-10 w-auto"
                style={{ objectFit: 'contain' }}
              />
            </div>

            <div className="flex items-center gap-8">
              <a href="#features" className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Features
              </a>
              <a href="#solutions" className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Solutions
              </a>
              <a href="#security" className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Security
              </a>
              <Link to="/login">
                <TassirButton variant="ghost" size="sm">
                  Sign In
                </TassirButton>
              </Link>
              <Link to="/login">
                <TassirButton variant="primary" size="sm">
                  Get Started
                </TassirButton>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ 
              background: 'rgba(66, 0, 166, 0.08)',
              border: '1px solid rgba(66, 0, 166, 0.2)'
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <span className="text-sm" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
              AI-Powered Enterprise Platform
            </span>
          </div>

          <h1 
            className="text-5xl font-semibold mb-6 leading-tight"
            style={{ color: 'var(--tassir-navy)', fontSize: '3.5rem', letterSpacing: '-0.02em' }}
          >
            Institutional Intelligence for
            <br />
            Mission-Critical Operations
          </h1>

          <p 
            className="text-xl mb-10 leading-relaxed"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Enterprise-grade platform designed for government agencies, executive teams,
            and organizations requiring the highest standards of operational control and security.
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <Link to="/login">
              <TassirButton variant="primary" size="lg">
                Request Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </TassirButton>
            </Link>
            <TassirButton variant="secondary" size="lg">
              View Documentation
            </TassirButton>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-8 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div 
                  className="text-3xl font-semibold mb-1"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  {stat.value}
                </div>
                <div 
                  className="text-sm"
                  style={{ color: 'var(--tassir-text-muted)' }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl font-semibold mb-4"
            style={{ color: 'var(--tassir-navy)' }}
          >
            Enterprise Capabilities
          </h2>
          <p 
            className="text-lg"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Comprehensive tools designed for operational excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={index}>
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${feature.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
                  {feature.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {feature.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="solutions" className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl font-semibold mb-4"
            style={{ color: 'var(--tassir-navy)' }}
          >
            Built for Your Role
          </h2>
          <p 
            className="text-lg"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Tailored experiences for every organizational level
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <GlassCard key={index} variant="large">
                <div className="text-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                  >
                    <Icon className="w-8 h-8" style={{ color: 'var(--tassir-navy)' }} />
                  </div>
                  <h3 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>
                    {useCase.role}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                    {useCase.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="max-w-[1400px] mx-auto px-6 py-20">
        <GlassCard variant="large">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div 
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
                style={{ background: 'rgba(16, 185, 129, 0.1)' }}
              >
                <Shield className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
                <span className="text-sm" style={{ color: 'var(--tassir-success)', fontWeight: 500 }}>
                  Government-Grade Security
                </span>
              </div>
              <h2 
                className="text-3xl font-semibold mb-4"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Built for Institutional Trust
              </h2>
              <p 
                className="text-lg mb-6"
                style={{ color: 'var(--tassir-text-secondary)' }}
              >
                Tassir is designed for organizations where security, compliance, and operational integrity are non-negotiable.
              </p>
              <div className="space-y-3">
                {[
                  'SOC 2 Type II Certified',
                  'GDPR and HIPAA Compliant',
                  'End-to-End Encryption',
                  'Comprehensive Audit Logging',
                  'Role-Based Access Control',
                  'Multi-Factor Authentication',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" style={{ color: 'var(--tassir-success)' }} />
                    <span style={{ color: 'var(--tassir-text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div 
                    className="p-3 rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                  >
                    <Lock className="w-6 h-6" style={{ color: 'var(--tassir-navy)' }} />
                  </div>
                  <div>
                    <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
                      Zero-Trust Architecture
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Every request is authenticated, authorized, and encrypted
                    </p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div 
                    className="p-3 rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(66, 0, 166, 0.08)' }}
                  >
                    <Brain className="w-6 h-6" style={{ color: 'var(--tassir-purple)' }} />
                  </div>
                  <div>
                    <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
                      AI Threat Detection
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Machine learning models identify anomalies in real-time
                    </p>
                  </div>
                </div>
              </GlassCard>
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div 
                    className="p-3 rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(255, 131, 41, 0.08)' }}
                  >
                    <Shield className="w-6 h-6" style={{ color: 'var(--tassir-orange)' }} />
                  </div>
                  <div>
                    <h4 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
                      Compliance Automation
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Automated audit trails and regulatory reporting
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <GlassCard variant="large">
          <div className="text-center max-w-2xl mx-auto py-8">
            <h2 
              className="text-3xl font-semibold mb-4"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Ready to Transform Your Operations?
            </h2>
            <p 
              className="text-lg mb-8"
              style={{ color: 'var(--tassir-text-secondary)' }}
            >
              Join leading government agencies and enterprise organizations using Tassir for mission-critical operations.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/login">
                <TassirButton variant="primary" size="lg">
                  Request Enterprise Demo
                </TassirButton>
              </Link>
              <TassirButton variant="secondary" size="lg">
                Contact Sales
              </TassirButton>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Footer */}
      <footer className="border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Product</h4>
              <div className="space-y-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <div>Features</div>
                <div>Security</div>
                <div>Integrations</div>
                <div>Pricing</div>
              </div>
            </div>
            <div>
              <h4 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Solutions</h4>
              <div className="space-y-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <div>Government</div>
                <div>Enterprise</div>
                <div>Healthcare</div>
                <div>Finance</div>
              </div>
            </div>
            <div>
              <h4 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Resources</h4>
              <div className="space-y-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <div>Documentation</div>
                <div>API Reference</div>
                <div>Support</div>
                <div>Status</div>
              </div>
            </div>
            <div>
              <h4 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Company</h4>
              <div className="space-y-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <div>About</div>
                <div>Careers</div>
                <div>Legal</div>
                <div>Privacy</div>
              </div>
            </div>
          </div>
          <div 
            className="pt-8 border-t text-sm text-center"
            style={{ borderColor: 'var(--tassir-glass-border)', color: 'var(--tassir-text-muted)' }}
          >
            © 2026 Tassir. Enterprise Platform for Institutional Operations.
          </div>
        </div>
      </footer>
    </div>
  );
}