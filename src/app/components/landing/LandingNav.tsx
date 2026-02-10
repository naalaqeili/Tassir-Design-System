import { useState } from "react";
import { Menu, X } from "lucide-react";
import { TassirButton } from "../TassirButton";

export interface NavLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface LandingNavProps {
  logo?: React.ReactNode;
  logoText?: string;
  links: NavLink[];
  ctaButton?: {
    text: string;
    onClick: () => void;
  };
}

export function LandingNav({
  logo,
  logoText = "Tassir",
  links,
  ctaButton
}: LandingNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav 
      className="sticky top-0 z-50 backdrop-blur-lg border-b"
      style={{
        background: 'rgba(247, 249, 255, 0.95)',
        borderColor: 'var(--tassir-glass-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            {logo ? (
              logo
            ) : (
              <div 
                className="text-2xl"
                style={{ 
                  color: 'var(--tassir-navy)',
                  fontWeight: 700,
                }}
              >
                {logoText}
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link, index) => (
              <button
                key={index}
                onClick={link.onClick}
                className="text-sm transition-colors hover:opacity-80"
                style={{ 
                  color: 'var(--tassir-text-secondary)',
                  fontWeight: 500,
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            {ctaButton && (
              <TassirButton 
                variant="primary" 
                size="sm"
                onClick={ctaButton.onClick}
              >
                {ctaButton.text}
              </TassirButton>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: 'var(--tassir-navy)' }}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden py-4 border-t"
            style={{ borderColor: 'var(--tassir-glass-border)' }}
          >
            <div className="flex flex-col gap-4">
              {links.map((link, index) => (
                <button
                  key={index}
                  onClick={() => {
                    link.onClick?.();
                    setMobileMenuOpen(false);
                  }}
                  className="text-left px-4 py-2 rounded-lg transition-colors"
                  style={{ 
                    color: 'var(--tassir-text-secondary)',
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                </button>
              ))}
              {ctaButton && (
                <div className="px-4 pt-2">
                  <TassirButton 
                    variant="primary" 
                    onClick={() => {
                      ctaButton.onClick();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    {ctaButton.text}
                  </TassirButton>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
