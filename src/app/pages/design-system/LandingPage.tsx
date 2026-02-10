import { Layout, Star, CheckCircle2, Users, Zap, Shield, ArrowRight } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";

export default function LandingPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Landing Page Components</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Hero sections, features, pricing, testimonials, and CTA components for marketing pages.
        </p>
      </div>

      <ComponentShowcase title="Hero Sections" description="Eye-catching introductory sections" icon={Layout}>
        <div 
          className="rounded-2xl p-16 text-center space-y-8"
          style={{ background: 'var(--tassir-navy)', color: 'white' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-4">
            <Star size={16} />
            <span className="text-sm">Trusted by 500+ Government Agencies</span>
          </div>
          
          <h1 className="text-5xl font-bold text-white max-w-4xl mx-auto">
            Enterprise Design System for Mission-Critical Applications
          </h1>
          
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Build professional, accessible, and secure applications with Tassir's 
            comprehensive component library and AI-powered features.
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg transition-all hover:shadow-xl flex items-center gap-2"
              style={{ background: 'var(--tassir-orange)', color: 'white' }}
            >
              Get Started
              <ArrowRight size={20} />
            </button>
            
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg transition-all hover:bg-white/20 border-2 border-white text-white"
            >
              View Documentation
            </button>
          </div>

          <div className="flex justify-center gap-12 pt-8">
            {[
              { value: '700+', label: 'Components' },
              { value: '99.9%', label: 'Uptime' },
              { value: 'WCAG 2.1', label: 'Compliant' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Feature Highlights" description="Product feature showcases" icon={Zap}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: 'Enterprise Security',
              description: 'Government-grade encryption and compliance with strict security standards.',
              color: 'var(--tassir-navy)'
            },
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Optimized performance for long-session usage and complex dashboards.',
              color: 'var(--tassir-orange)'
            },
            {
              icon: Users,
              title: 'Team Collaboration',
              description: 'Built-in tools for seamless collaboration across departments.',
              color: 'var(--tassir-purple)'
            },
          ].map((feature) => (
            <div key={feature.title} className="tassir-card p-8 text-center space-y-4 hover:shadow-xl transition-shadow">
              <div 
                className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center"
                style={{ background: feature.color }}
              >
                <feature.icon size={32} color="white" />
              </div>
              
              <h3 style={{ color: 'var(--tassir-navy)' }}>
                {feature.title}
              </h3>
              
              <p style={{ color: 'var(--tassir-text-secondary)' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Pricing Tables" description="Clear pricing presentation" icon={Layout}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Starter',
              price: '$299',
              period: 'per month',
              features: ['50 Users', 'Basic Support', 'Standard Components', 'Email Support'],
              cta: 'Start Free Trial',
              highlighted: false
            },
            {
              name: 'Professional',
              price: '$799',
              period: 'per month',
              features: ['500 Users', 'Priority Support', 'All Components', 'AI Features', 'Phone Support'],
              cta: 'Get Started',
              highlighted: true
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              period: 'contact us',
              features: ['Unlimited Users', '24/7 Support', 'Custom Components', 'Dedicated Manager', 'SLA Guarantee'],
              cta: 'Contact Sales',
              highlighted: false
            },
          ].map((plan) => (
            <div 
              key={plan.name}
              className={`p-8 rounded-2xl space-y-6 ${plan.highlighted ? 'ring-2' : ''}`}
              style={{ 
                background: plan.highlighted ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                color: plan.highlighted ? 'white' : 'var(--tassir-text-primary)',
                ringColor: plan.highlighted ? 'var(--tassir-orange)' : undefined,
                border: plan.highlighted ? 'none' : '1px solid var(--tassir-glass-border)'
              }}
            >
              {plan.highlighted && (
                <div 
                  className="px-3 py-1 rounded-full text-xs font-medium inline-block"
                  style={{ background: 'var(--tassir-orange)', color: 'white' }}
                >
                  Most Popular
                </div>
              )}
              
              <div>
                <h3 className={plan.highlighted ? 'text-white' : ''} style={{ color: plan.highlighted ? 'white' : 'var(--tassir-navy)' }}>
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ml-2 ${plan.highlighted ? 'opacity-80' : ''}`} style={{ color: plan.highlighted ? 'white' : 'var(--tassir-text-secondary)' }}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 size={18} style={{ color: plan.highlighted ? 'var(--tassir-orange)' : 'var(--tassir-success)' }} />
                    <span className={`text-sm ${plan.highlighted ? 'text-white' : ''}`} style={{ color: plan.highlighted ? 'white' : 'var(--tassir-text-secondary)' }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button 
                className="w-full px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{
                  background: plan.highlighted ? 'var(--tassir-orange)' : 'var(--tassir-navy)',
                  color: 'white'
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Testimonials" description="Customer feedback and reviews" icon={Users}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: 'Sarah Johnson',
              role: 'CTO, Federal Agency',
              quote: 'Tassir transformed how we build internal tools. The government-grade security and accessibility features are exactly what we needed.',
              rating: 5
            },
            {
              name: 'Michael Chen',
              role: 'Director of Operations',
              quote: 'The AI-powered components have significantly reduced our development time while maintaining the highest standards of quality.',
              rating: 5
            },
          ].map((testimonial) => (
            <div key={testimonial.name} className="tassir-card p-8 space-y-4">
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={20} fill="var(--tassir-orange)" style={{ color: 'var(--tassir-orange)' }} />
                ))}
              </div>
              
              <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--tassir-navy)', color: 'white' }}
                >
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Call to Action" description="Conversion-focused sections" icon={ArrowRight}>
        <div 
          className="rounded-2xl p-16 text-center space-y-6"
          style={{ background: 'linear-gradient(135deg, var(--tassir-navy), var(--tassir-purple))' }}
        >
          <h2 className="text-4xl font-bold text-white">
            Ready to Build Better Applications?
          </h2>
          
          <p className="text-xl text-white opacity-90 max-w-2xl mx-auto">
            Join hundreds of government agencies and enterprises using Tassir to create 
            mission-critical applications with confidence.
          </p>

          <div className="flex items-center justify-center gap-4 pt-6">
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg transition-all hover:shadow-2xl flex items-center gap-2"
              style={{ background: 'var(--tassir-orange)', color: 'white' }}
            >
              Start Your Free Trial
              <ArrowRight size={20} />
            </button>
            
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg transition-all hover:bg-white/20 text-white"
            >
              Schedule Demo
            </button>
          </div>

          <p className="text-sm text-white opacity-75 pt-4">
            No credit card required • 30-day money-back guarantee • Enterprise support included
          </p>
        </div>
      </ComponentShowcase>
    </div>
  );
}
