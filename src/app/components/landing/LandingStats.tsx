import { LucideIcon } from "lucide-react";

export interface Stat {
  value: string;
  label: string;
  icon?: LucideIcon;
  suffix?: string;
}

interface LandingStatsProps {
  title?: string;
  stats: Stat[];
  variant?: 'light' | 'dark';
}

export function LandingStats({
  title,
  stats,
  variant = 'light'
}: LandingStatsProps) {
  const isDark = variant === 'dark';

  return (
    <div 
      className="py-16 lg:py-20"
      style={{ 
        background: isDark 
          ? 'var(--tassir-navy)' 
          : 'var(--tassir-background)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {title && (
          <h2 
            className="text-3xl lg:text-4xl text-center mb-12"
            style={{ 
              color: isDark ? 'white' : 'var(--tassir-navy)',
              fontWeight: 700,
            }}
          >
            {title}
          </h2>
        )}

        <div className={`grid grid-cols-2 lg:grid-cols-${stats.length > 4 ? '4' : stats.length} gap-8`}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="text-center"
              >
                {Icon && (
                  <div className="flex justify-center mb-3">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: isDark 
                          ? 'rgba(255, 255, 255, 0.1)' 
                          : 'rgba(15, 29, 74, 0.08)',
                      }}
                    >
                      <Icon 
                        className="w-6 h-6" 
                        style={{ 
                          color: isDark ? 'white' : 'var(--tassir-navy)' 
                        }} 
                      />
                    </div>
                  </div>
                )}
                <div 
                  className="text-4xl lg:text-5xl mb-2"
                  style={{ 
                    color: isDark ? 'white' : 'var(--tassir-navy)',
                    fontWeight: 700,
                  }}
                >
                  {stat.value}{stat.suffix}
                </div>
                <div 
                  className="text-sm lg:text-base"
                  style={{ 
                    color: isDark 
                      ? 'rgba(255, 255, 255, 0.8)' 
                      : 'var(--tassir-text-secondary)',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
