import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface ComponentShowcaseProps {
  title: string;
  description: string;
  icon: LucideIcon;
  children: ReactNode;
}

export function ComponentShowcase({ 
  title, 
  description, 
  icon: Icon, 
  children 
}: ComponentShowcaseProps) {
  return (
    <section className="tassir-card p-8 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Icon size={24} style={{ color: 'var(--tassir-navy)' }} />
          <h2 style={{ color: 'var(--tassir-navy)' }}>{title}</h2>
        </div>
        <p style={{ color: 'var(--tassir-text-secondary)' }}>
          {description}
        </p>
      </div>
      <div>{children}</div>
    </section>
  );
}
