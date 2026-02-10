import { LucideIcon } from "lucide-react";
import { GlassCard } from "../GlassCard";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight?: boolean;
  aiPowered?: boolean;
}

interface LandingFeaturesProps {
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
}

export function LandingFeatures({
  title,
  subtitle,
  features,
  columns = 3
}: LandingFeaturesProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className="py-20 lg:py-28" style={{ background: 'var(--tassir-section-bg)' }}>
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

        {/* Features Grid */}
        <div className={`grid ${gridCols[columns]} gap-6`}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard 
                key={index}
                className="relative group hover:shadow-xl transition-all duration-300"
              >
                {/* AI Badge */}
                {feature.aiPowered && (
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

                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: feature.highlight 
                      ? 'linear-gradient(135deg, var(--tassir-navy) 0%, var(--tassir-purple) 100%)'
                      : feature.aiPowered
                      ? 'linear-gradient(135deg, var(--tassir-purple) 0%, #6B21A8 100%)'
                      : 'rgba(15, 29, 74, 0.08)',
                  }}
                >
                  <Icon 
                    className="w-7 h-7" 
                    style={{ 
                      color: feature.highlight || feature.aiPowered 
                        ? 'white' 
                        : 'var(--tassir-navy)' 
                    }} 
                  />
                </div>

                {/* Content */}
                <h3 
                  className="text-xl mb-2"
                  style={{ 
                    color: 'var(--tassir-navy)',
                    fontWeight: 600,
                  }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--tassir-text-secondary)' }}
                >
                  {feature.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
