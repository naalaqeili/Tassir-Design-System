import { Check, Sparkles } from "lucide-react";
import { TassirButton } from "../TassirButton";
import { GlassCard } from "../GlassCard";

export interface PricingPlan {
  name: string;
  description: string;
  price: {
    amount: string;
    period: string;
  };
  features: string[];
  highlighted?: boolean;
  aiPowered?: boolean;
  cta: {
    text: string;
    onClick: () => void;
  };
}

interface LandingPricingProps {
  title: string;
  subtitle?: string;
  plans: PricingPlan[];
}

export function LandingPricing({
  title,
  subtitle,
  plans
}: LandingPricingProps) {
  return (
    <div className="py-20 lg:py-28" style={{ background: 'var(--tassir-background)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className="text-4xl lg:text-5xl mb-4"
            style={{ 
              color: 'var(--tassir-navy)',
              fontWeight: 700,
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p 
              className="text-lg lg:text-xl"
              style={{ color: 'var(--tassir-text-secondary)' }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <GlassCard 
              key={index}
              className={`relative ${plan.highlighted ? 'ring-2 shadow-2xl' : ''}`}
              style={plan.highlighted ? {
                ringColor: plan.aiPowered ? 'var(--tassir-purple)' : 'var(--tassir-navy)',
              } : {}}
            >
              {/* Highlighted Badge */}
              {plan.highlighted && (
                <div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs"
                  style={{
                    background: plan.aiPowered 
                      ? 'linear-gradient(135deg, var(--tassir-purple) 0%, #6B21A8 100%)'
                      : 'var(--tassir-navy)',
                    color: 'white',
                    fontWeight: 600,
                  }}
                >
                  {plan.aiPowered ? (
                    <>
                      <Sparkles className="w-3 h-3 inline mr-1" />
                      Most Popular
                    </>
                  ) : (
                    'Most Popular'
                  )}
                </div>
              )}

              {/* AI Badge */}
              {plan.aiPowered && !plan.highlighted && (
                <div 
                  className="absolute top-4 right-4 text-xs px-2 py-1 rounded"
                  style={{
                    background: 'rgba(66, 0, 166, 0.1)',
                    color: 'var(--tassir-purple)',
                    fontWeight: 600,
                  }}
                >
                  AI
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 
                  className="text-2xl mb-2"
                  style={{ 
                    color: 'var(--tassir-navy)',
                    fontWeight: 700,
                  }}
                >
                  {plan.name}
                </h3>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--tassir-text-secondary)' }}
                >
                  {plan.description}
                </p>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span 
                    className="text-5xl"
                    style={{ 
                      color: 'var(--tassir-navy)',
                      fontWeight: 700,
                    }}
                  >
                    {plan.price.amount}
                  </span>
                  <span 
                    className="text-lg"
                    style={{ color: 'var(--tassir-text-muted)' }}
                  >
                    {plan.price.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: plan.highlighted 
                          ? (plan.aiPowered ? 'rgba(66, 0, 166, 0.1)' : 'rgba(15, 29, 74, 0.1)')
                          : 'rgba(15, 29, 74, 0.05)',
                      }}
                    >
                      <Check 
                        className="w-3 h-3" 
                        style={{ 
                          color: plan.highlighted 
                            ? (plan.aiPowered ? 'var(--tassir-purple)' : 'var(--tassir-navy)')
                            : 'var(--tassir-text-secondary)'
                        }} 
                      />
                    </div>
                    <span 
                      className="text-sm"
                      style={{ color: 'var(--tassir-text-secondary)' }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <TassirButton 
                variant={plan.highlighted ? "primary" : "secondary"}
                onClick={plan.cta.onClick}
                className="w-full"
                style={plan.highlighted && plan.aiPowered ? {
                  background: 'linear-gradient(135deg, var(--tassir-purple) 0%, #6B21A8 100%)',
                } : {}}
              >
                {plan.cta.text}
              </TassirButton>
            </GlassCard>
          ))}
        </div>

        {/* Enterprise Note */}
        <div className="text-center mt-12">
          <p 
            className="text-sm"
            style={{ color: 'var(--tassir-text-muted)' }}
          >
            Looking for enterprise solutions with custom SLAs and dedicated support?{' '}
            <button 
              className="hover:opacity-80 transition-opacity"
              style={{ 
                color: 'var(--tassir-navy)',
                fontWeight: 600,
              }}
            >
              Contact our sales team
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
