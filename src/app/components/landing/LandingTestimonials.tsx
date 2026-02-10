import { Quote, Star } from "lucide-react";
import { GlassCard } from "../GlassCard";

export interface Testimonial {
  quote: string;
  author: {
    name: string;
    role: string;
    organization: string;
    avatar?: string;
  };
  rating?: number;
}

interface LandingTestimonialsProps {
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
}

export function LandingTestimonials({
  title,
  subtitle,
  testimonials
}: LandingTestimonialsProps) {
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

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index} className="flex flex-col">
              {/* Quote Icon */}
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ background: 'rgba(15, 29, 74, 0.08)' }}
              >
                <Quote className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
              </div>

              {/* Rating */}
              {testimonial.rating && (
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4"
                      style={{
                        color: i < testimonial.rating! ? 'var(--tassir-orange)' : 'var(--tassir-glass-border)',
                        fill: i < testimonial.rating! ? 'var(--tassir-orange)' : 'none',
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Quote */}
              <p 
                className="text-base mb-6 flex-grow"
                style={{ 
                  color: 'var(--tassir-text-secondary)',
                  lineHeight: 1.7,
                }}
              >
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                {testimonial.author.avatar ? (
                  <img 
                    src={testimonial.author.avatar} 
                    alt={testimonial.author.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg"
                    style={{
                      background: 'var(--tassir-navy)',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  >
                    {testimonial.author.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div 
                    className="text-sm mb-0.5"
                    style={{ 
                      color: 'var(--tassir-navy)',
                      fontWeight: 600,
                    }}
                  >
                    {testimonial.author.name}
                  </div>
                  <div 
                    className="text-xs"
                    style={{ color: 'var(--tassir-text-muted)' }}
                  >
                    {testimonial.author.role} • {testimonial.author.organization}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
