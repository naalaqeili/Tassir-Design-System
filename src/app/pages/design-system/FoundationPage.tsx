import { 
  Box, MousePointer, Square, Type, Layers, 
  Sparkles, Check, X, ChevronRight, Download,
  Plus, Edit, Trash2, Search, Settings, Star
} from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";

export default function FoundationPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Foundation</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Core building blocks including typography, buttons, cards, and utilities.
        </p>
      </div>

      {/* Typography */}
      <ComponentShowcase
        title="Typography"
        description="Type scale optimized for executive dashboards and long-session usage"
        icon={Type}
      >
        <div className="space-y-6">
          <div className="tassir-card p-6 space-y-4">
            <h1>Heading 1 - Enterprise Dashboard</h1>
            <h2>Heading 2 - Section Title</h2>
            <h3>Heading 3 - Component Header</h3>
            <h4>Heading 4 - Subsection</h4>
            <h5>Heading 5 - Label</h5>
            <h6>Heading 6 - Small Header</h6>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              Body text optimized for readability at 14px. Perfect for long-form content, 
              descriptions, and documentation in government and enterprise applications.
            </p>
            <small style={{ color: 'var(--tassir-text-muted)' }}>
              Caption text at 12px for metadata, timestamps, and supplementary information.
            </small>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="tassir-card p-4">
              <p className="font-normal" style={{ color: 'var(--tassir-navy)' }}>Regular (400)</p>
            </div>
            <div className="tassir-card p-4">
              <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>Medium (500)</p>
            </div>
            <div className="tassir-card p-4">
              <p className="font-semibold" style={{ color: 'var(--tassir-navy)' }}>Semibold (600)</p>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Buttons */}
      <ComponentShowcase
        title="Buttons"
        description="52+ button variants for every use case"
        icon={MousePointer}
      >
        <div className="space-y-6">
          {/* Primary Buttons */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Primary Actions</h3>
            <div className="flex flex-wrap gap-4">
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Primary Button
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg flex items-center gap-2"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                <Download size={18} />
                With Icon
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg flex items-center gap-2"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Next Step
                <ChevronRight size={18} />
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all opacity-50 cursor-not-allowed"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
                disabled
              >
                Disabled
              </button>
            </div>
          </div>

          {/* Secondary Buttons */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Secondary Actions</h3>
            <div className="flex flex-wrap gap-4">
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all tassir-glass hover:shadow-lg"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Secondary
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all border-2 hover:shadow-lg"
                style={{ 
                  borderColor: 'var(--tassir-navy)', 
                  color: 'var(--tassir-navy)',
                  background: 'transparent'
                }}
              >
                Outlined
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:bg-white/50"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Ghost
              </button>
            </div>
          </div>

          {/* Accent Buttons */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Accent Colors</h3>
            <div className="flex flex-wrap gap-4">
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-orange)', color: 'white' }}
              >
                Call to Action
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg flex items-center gap-2"
                style={{ background: 'var(--tassir-purple)', color: 'white' }}
              >
                <Sparkles size={18} />
                AI Powered
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-success)', color: 'white' }}
              >
                <Check size={18} className="inline mr-2" />
                Approve
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-error)', color: 'white' }}
              >
                <X size={18} className="inline mr-2" />
                Reject
              </button>
            </div>
          </div>

          {/* Button Sizes */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <button 
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Small
              </button>
              
              <button 
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Medium
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Large
              </button>
              
              <button 
                className="px-8 py-4 rounded-lg text-lg font-medium transition-all"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Extra Large
              </button>
            </div>
          </div>

          {/* Icon Buttons */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Icon Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                <Plus size={20} />
              </button>
              
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                <Edit size={20} />
              </button>
              
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-error)', color: 'white' }}
              >
                <Trash2 size={20} />
              </button>
              
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all tassir-glass hover:shadow-lg"
                style={{ color: 'var(--tassir-navy)' }}
              >
                <Search size={20} />
              </button>
              
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all tassir-glass hover:shadow-lg"
                style={{ color: 'var(--tassir-navy)' }}
              >
                <Settings size={20} />
              </button>
              
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-orange)', color: 'white' }}
              >
                <Star size={20} />
              </button>
            </div>
          </div>

          {/* Loading States */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Loading States</h3>
            <div className="flex flex-wrap gap-4">
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-3"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
                disabled
              >
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Loading...
              </button>
              
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-3 tassir-glass"
                style={{ color: 'var(--tassir-navy)' }}
                disabled
              >
                <div 
                  className="w-4 h-4 border-2 rounded-full animate-spin"
                  style={{ 
                    borderColor: 'var(--tassir-navy)', 
                    borderTopColor: 'transparent' 
                  }}
                ></div>
                Processing...
              </button>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Cards */}
      <ComponentShowcase
        title="Cards"
        description="Glass cards with multiple variants and states"
        icon={Square}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Standard Card */}
          <div className="tassir-card p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--tassir-section)' }}
              >
                <Box size={24} style={{ color: 'var(--tassir-navy)' }} />
              </div>
              <div>
                <h4 style={{ color: 'var(--tassir-navy)' }}>Standard Card</h4>
                <small style={{ color: 'var(--tassir-text-muted)' }}>Glass effect</small>
              </div>
            </div>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              Default card with glassmorphism effect, perfect for content grouping.
            </p>
          </div>

          {/* Hover Card */}
          <div className="tassir-card p-6 space-y-3 hover:shadow-xl transition-shadow cursor-pointer">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--tassir-navy)' }}
              >
                <MousePointer size={24} color="white" />
              </div>
              <div>
                <h4 style={{ color: 'var(--tassir-navy)' }}>Hover Effect</h4>
                <small style={{ color: 'var(--tassir-text-muted)' }}>Interactive</small>
              </div>
            </div>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              Card with enhanced shadow on hover for interactive elements.
            </p>
          </div>

          {/* AI Card */}
          <div 
            className="p-6 space-y-3 rounded-lg"
            style={{ 
              background: 'var(--tassir-purple)',
              color: 'white'
            }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(255, 255, 255, 0.2)' }}
              >
                <Sparkles size={24} color="white" />
              </div>
              <div>
                <h4 className="text-white">AI Feature Card</h4>
                <small className="text-white opacity-80">Exclusive purple</small>
              </div>
            </div>
            <p className="text-white opacity-90">
              Reserved for AI-powered features and components only.
            </p>
          </div>

          {/* Stat Card */}
          <div className="tassir-card p-6 text-center space-y-2">
            <div 
              className="text-4xl font-bold"
              style={{ color: 'var(--tassir-navy)' }}
            >
              99.9%
            </div>
            <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
              Uptime
            </p>
            <small style={{ color: 'var(--tassir-text-muted)' }}>
              Last 30 days
            </small>
          </div>

          {/* Bordered Card */}
          <div 
            className="p-6 space-y-3 rounded-lg"
            style={{ 
              border: '2px solid var(--tassir-navy)',
              background: 'var(--tassir-glass-bg)'
            }}
          >
            <h4 style={{ color: 'var(--tassir-navy)' }}>Bordered Variant</h4>
            <p style={{ color: 'var(--tassir-text-secondary)' }}>
              Emphasized card with strong border for important content.
            </p>
          </div>

          {/* Success Card */}
          <div 
            className="p-6 space-y-3 rounded-lg"
            style={{ 
              background: 'var(--tassir-success)',
              color: 'white'
            }}
          >
            <div className="flex items-center gap-2">
              <Check size={24} />
              <h4 className="text-white">Success State</h4>
            </div>
            <p className="text-white opacity-90">
              Operation completed successfully.
            </p>
          </div>
        </div>
      </ComponentShowcase>

      {/* Badges and Tags */}
      <ComponentShowcase
        title="Badges & Tags"
        description="Status indicators and labels"
        icon={Layers}
      >
        <div className="space-y-6">
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Status Badges</h3>
            <div className="flex flex-wrap gap-3">
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Primary
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--tassir-success)', color: 'white' }}
              >
                Active
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--tassir-warning)', color: 'white' }}
              >
                Pending
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--tassir-error)', color: 'white' }}
              >
                Error
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--tassir-info)', color: 'white' }}
              >
                Info
              </span>
              <span className="tassir-ai-badge">
                AI Powered
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Count Badges</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative">
                <button 
                  className="px-6 py-3 rounded-lg font-medium tassir-glass"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  Notifications
                </button>
                <span 
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'var(--tassir-error)', color: 'white' }}
                >
                  5
                </span>
              </div>
              
              <div className="relative">
                <button 
                  className="px-6 py-3 rounded-lg font-medium tassir-glass"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  Messages
                </button>
                <span 
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'var(--tassir-orange)', color: 'white' }}
                >
                  12
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Pill Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['Government', 'Enterprise', 'Executive', 'Mission-Critical', 'Secure', 'Accessible'].map((tag) => (
                <span 
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs tassir-glass"
                  style={{ color: 'var(--tassir-navy)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
