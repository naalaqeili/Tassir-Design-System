import { ArrowRight, Sparkles } from "lucide-react";
import { TassirButton } from "../TassirButton";

interface LandingHeroProps {
  title: string;
  subtitle: string;
  description: string;
  primaryCTA: {
    text: string;
    onClick: () => void;
  };
  secondaryCTA?: {
    text: string;
    onClick: () => void;
  };
  aiPowered?: boolean;
  badge?: string;
}

export function LandingHero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  aiPowered = false,
  badge
}: LandingHeroProps) {
  return (
    <div 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'var(--tassir-background)' }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-30 blur-3xl"
          style={{ background: 'var(--tassir-navy)' }}
        />
        <div 
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--tassir-orange)' }}
        />
        {aiPowered && (
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: 'var(--tassir-purple)' }}
          />
        )}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          {badge && (
            <div className="flex items-center justify-center mb-6">
              <div 
                className="px-4 py-2 rounded-full text-sm backdrop-blur-sm border"
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderColor: 'var(--tassir-glass-border)',
                  color: 'var(--tassir-navy)',
                  fontWeight: 500,
                }}
              >
                {aiPowered && <Sparkles className="w-4 h-4 inline mr-2" style={{ color: 'var(--tassir-purple)' }} />}
                {badge}
              </div>
            </div>
          )}

          {/* Main Heading */}
          <h1 
            className="text-5xl lg:text-7xl mb-6"
            style={{ 
              color: 'var(--tassir-navy)',
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p 
            className="text-2xl lg:text-3xl mb-6"
            style={{ 
              color: 'var(--tassir-text-secondary)',
              fontWeight: 500,
            }}
          >
            {subtitle}
          </p>

          {/* Description */}
          <p 
            className="text-lg lg:text-xl mb-10 max-w-3xl mx-auto"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <TassirButton 
              variant="primary" 
              size="lg"
              onClick={primaryCTA.onClick}
              className="min-w-[200px]"
            >
              {primaryCTA.text}
              <ArrowRight className="w-5 h-5 ml-2" />
            </TassirButton>
            
            {secondaryCTA && (
              <TassirButton 
                variant="secondary" 
                size="lg"
                onClick={secondaryCTA.onClick}
                className="min-w-[200px]"
              >
                {secondaryCTA.text}
              </TassirButton>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-muted)' }}>
              Trusted by government agencies and enterprises worldwide
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {['SOC 2 Compliant', 'ISO 27001 Certified', 'GDPR Ready', 'FedRAMP Authorized'].map((badge) => (
                <div 
                  key={badge}
                  className="text-xs px-3 py-1.5 rounded-lg"
                  style={{
                    background: 'rgba(15, 29, 74, 0.05)',
                    color: 'var(--tassir-text-secondary)',
                    fontWeight: 500,
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
