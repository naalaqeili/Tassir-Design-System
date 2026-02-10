import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";

export interface FooterLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface LandingFooterProps {
  logo?: React.ReactNode;
  logoText?: string;
  description?: string;
  sections: FooterSection[];
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
  copyright?: string;
}

export function LandingFooter({
  logo,
  logoText = "Tassir",
  description,
  sections,
  contact,
  social,
  copyright
}: LandingFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="border-t"
      style={{ 
        background: 'var(--tassir-navy)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {logo ? (
                logo
              ) : (
                <div 
                  className="text-2xl"
                  style={{ 
                    color: 'white',
                    fontWeight: 700,
                  }}
                >
                  {logoText}
                </div>
              )}
            </div>
            
            {description && (
              <p 
                className="text-sm mb-6 max-w-sm"
                style={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: 1.6,
                }}
              >
                {description}
              </p>
            )}

            {/* Contact Info */}
            {contact && (
              <div className="space-y-3">
                {contact.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4" style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    <a 
                      href={`mailto:${contact.email}`}
                      className="text-sm hover:opacity-80 transition-opacity"
                      style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    >
                      {contact.email}
                    </a>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4" style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-sm hover:opacity-80 transition-opacity"
                      style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    >
                      {contact.phone}
                    </a>
                  </div>
                )}
                {contact.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-0.5" style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    <span 
                      className="text-sm"
                      style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    >
                      {contact.address}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Link Sections */}
          {sections.map((section, index) => (
            <div key={index}>
              <h4 
                className="text-sm mb-4"
                style={{ 
                  color: 'white',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={link.onClick}
                      className="text-sm hover:opacity-80 transition-opacity"
                      style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div 
          className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <p 
            className="text-sm"
            style={{ color: 'rgba(255, 255, 255, 0.5)' }}
          >
            {copyright || `© ${currentYear} ${logoText}. All rights reserved.`}
          </p>

          {/* Social Links */}
          {social && (
            <div className="flex items-center gap-4">
              {social.linkedin && (
                <a 
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Linkedin className="w-5 h-5" style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                </a>
              )}
              {social.twitter && (
                <a 
                  href={social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Twitter className="w-5 h-5" style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                </a>
              )}
              {social.github && (
                <a 
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Github className="w-5 h-5" style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
