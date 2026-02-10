import { ArrowRight, Sparkles } from "lucide-react";
import { TassirButton } from "../TassirButton";

interface LandingCTAProps {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  variant?: 'default' | 'gradient' | 'ai';
}

export function LandingCTA({
  title,
  description,
  primaryButton,
  secondaryButton,
  variant = 'default'
}: LandingCTAProps) {
  const getBackgroundStyle = () => {
    switch (variant) {
      case 'gradient':
        return {
          background: 'linear-gradient(135deg, var(--tassir-navy) 0%, #1e3a8a 100%)',
        };
      case 'ai':
        return {
          background: 'linear-gradient(135deg, var(--tassir-purple) 0%, #6B21A8 100%)',
        };
      default:
        return {
          background: 'var(--tassir-navy)',
        };
    }
  };

  return (
    <div className="py-20 lg:py-28" style={{ background: 'var(--tassir-section-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div 
          className="relative rounded-3xl p-12 lg:p-16 overflow-hidden"
          style={getBackgroundStyle()}
        >
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div 
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl"
              style={{ background: 'white' }}
            />
            <div 
              className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 blur-3xl"
              style={{ background: 'white' }}
            />
          </div>

          <div className="relative text-center max-w-3xl mx-auto">
            {variant === 'ai' && (
              <div className="flex items-center justify-center mb-6">
                <div 
                  className="px-4 py-2 rounded-full text-sm backdrop-blur-sm"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    fontWeight: 600,
                  }}
                >
                  <Sparkles className="w-4 h-4 inline mr-2" />
                  AI-Powered Platform
                </div>
              </div>
            )}

            <h2 
              className="text-4xl lg:text-5xl mb-6"
              style={{ 
                color: 'white',
                fontWeight: 700,
              }}
            >
              {title}
            </h2>

            <p 
              className="text-lg lg:text-xl mb-10"
              style={{ 
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: 1.6,
              }}
            >
              {description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <TassirButton 
                variant="secondary" 
                size="lg"
                onClick={primaryButton.onClick}
                className="min-w-[200px]"
                style={{
                  background: 'white',
                  color: variant === 'ai' ? 'var(--tassir-purple)' : 'var(--tassir-navy)',
                }}
              >
                {primaryButton.text}
                <ArrowRight className="w-5 h-5 ml-2" />
              </TassirButton>
              
              {secondaryButton && (
                <TassirButton 
                  variant="ghost" 
                  size="lg"
                  onClick={secondaryButton.onClick}
                  className="min-w-[200px]"
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    color: 'white',
                  }}
                >
                  {secondaryButton.text}
                </TassirButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
