import { Bot, Sparkles, Brain, Zap, Target, TrendingUp, AlertCircle } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";

export default function AIComponentsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <h1 style={{ color: 'var(--tassir-navy)' }}>AI Components</h1>
          <span className="tassir-ai-badge">Exclusive Purple Brand</span>
        </div>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          AI-powered components reserved exclusively for artificial intelligence features. 
          All components use the dedicated purple (#4200A6) brand color.
        </p>
      </div>

      {/* AI Suggestions */}
      <ComponentShowcase
        title="AI Suggestions"
        description="Intelligent recommendations powered by AI"
        icon={Sparkles}
      >
        <div className="space-y-6">
          {/* Inline Suggestion */}
          <div className="tassir-card p-6">
            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--tassir-purple)' }}
              >
                <Sparkles size={20} color="white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 style={{ color: 'var(--tassir-purple)' }}>AI Suggestion</h4>
                  <span 
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{ background: 'var(--tassir-purple)', color: 'white' }}
                  >
                    High Confidence
                  </span>
                </div>
                <p style={{ color: 'var(--tassir-text-secondary)' }}>
                  Based on historical data, consider scheduling this task for Tuesday morning 
                  when team productivity is 32% higher.
                </p>
                <div className="flex gap-3 mt-4">
                  <button 
                    className="px-4 py-2 rounded-lg font-medium text-sm transition-all"
                    style={{ background: 'var(--tassir-purple)', color: 'white' }}
                  >
                    Apply Suggestion
                  </button>
                  <button 
                    className="px-4 py-2 rounded-lg font-medium text-sm transition-all tassir-glass"
                    style={{ color: 'var(--tassir-navy)' }}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Multiple Suggestions */}
          <div className="tassir-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Bot size={20} style={{ color: 'var(--tassir-purple)' }} />
              <h3 style={{ color: 'var(--tassir-navy)' }}>Recommended Actions</h3>
            </div>
            
            <div className="space-y-3">
              {[
                { title: 'Optimize Budget Allocation', confidence: 95, impact: 'High' },
                { title: 'Update Security Protocols', confidence: 88, impact: 'Critical' },
                { title: 'Schedule Team Training', confidence: 76, impact: 'Medium' },
              ].map((suggestion) => (
                <div 
                  key={suggestion.title}
                  className="p-4 rounded-lg border hover:shadow-md transition-all cursor-pointer"
                  style={{ 
                    borderColor: 'var(--tassir-purple)',
                    borderWidth: '2px'
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 style={{ color: 'var(--tassir-navy)' }}>{suggestion.title}</h4>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1">
                          <div className="w-20 h-2 rounded-full" style={{ background: 'var(--tassir-section)' }}>
                            <div 
                              className="h-full rounded-full"
                              style={{ 
                                width: `${suggestion.confidence}%`,
                                background: 'var(--tassir-purple)'
                              }}
                            />
                          </div>
                          <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                            {suggestion.confidence}% confident
                          </span>
                        </div>
                        <span 
                          className="px-2 py-0.5 rounded text-xs font-medium"
                          style={{
                            background: suggestion.impact === 'Critical' ? 'var(--tassir-error)' :
                                      suggestion.impact === 'High' ? 'var(--tassir-warning)' :
                                      'var(--tassir-info)',
                            color: 'white'
                          }}
                        >
                          {suggestion.impact} Impact
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* AI AutoFill */}
      <ComponentShowcase
        title="AI AutoFill"
        description="Smart form completion and data prediction"
        icon={Brain}
      >
        <div className="tassir-card p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Project Description
              </label>
              <div className="relative">
                <textarea
                  placeholder="Start typing and AI will suggest completions..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg tassir-glass"
                  style={{ color: 'var(--tassir-text-primary)' }}
                />
                <button 
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1"
                  style={{ background: 'var(--tassir-purple)', color: 'white' }}
                >
                  <Sparkles size={14} />
                  AI Complete
                </button>
              </div>
            </div>

            <div 
              className="p-4 rounded-lg flex items-start gap-3"
              style={{ background: 'var(--tassir-purple)', color: 'white' }}
            >
              <Brain size={20} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1">AI Suggestion:</p>
                <p className="text-sm opacity-90">
                  "This enterprise-level project focuses on modernizing legacy systems 
                  with a cloud-first architecture, expected completion in Q3 2026."
                </p>
                <div className="flex gap-2 mt-3">
                  <button className="px-3 py-1 rounded text-xs font-medium bg-white text-purple-900">
                    Accept
                  </button>
                  <button className="px-3 py-1 rounded text-xs font-medium bg-white/20">
                    Refine
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* AI Validation */}
      <ComponentShowcase
        title="AI Validation"
        description="Intelligent data validation and error prevention"
        icon={Target}
      >
        <div className="space-y-6">
          <div className="tassir-card p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Budget Amount
              </label>
              <input
                type="text"
                value="$2,500,000"
                readOnly
                className="w-full px-4 py-3 rounded-lg"
                style={{ 
                  background: 'var(--tassir-glass-bg)',
                  border: '2px solid var(--tassir-warning)',
                  color: 'var(--tassir-text-primary)'
                }}
              />
            </div>

            <div 
              className="p-4 rounded-lg flex items-start gap-3"
              style={{ 
                background: 'rgba(66, 0, 166, 0.1)',
                border: '1px solid var(--tassir-purple)'
              }}
            >
              <AlertCircle size={20} style={{ color: 'var(--tassir-purple)' }} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
                  AI Validation Warning
                </p>
                <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  This amount is 47% higher than similar projects. Historical data suggests 
                  an optimal range of $1.2M - $1.8M for this category.
                </p>
                <button 
                  className="mt-3 px-3 py-1.5 rounded text-xs font-medium"
                  style={{ background: 'var(--tassir-purple)', color: 'white' }}
                >
                  View Analysis
                </button>
              </div>
            </div>
          </div>

          <div className="tassir-card p-6">
            <div 
              className="p-4 rounded-lg flex items-start gap-3"
              style={{ 
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid var(--tassir-success)'
              }}
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--tassir-success)' }}
              >
                ✓
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: 'var(--tassir-success)' }}>
                  AI Validated
                </p>
                <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  All data points have been cross-referenced and validated against 
                  enterprise standards. No anomalies detected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* AI Predictions */}
      <ComponentShowcase
        title="AI Predictions"
        description="Forecast and trend prediction visualizations"
        icon={TrendingUp}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            className="p-6 rounded-lg space-y-4"
            style={{ background: 'var(--tassir-purple)', color: 'white' }}
          >
            <div className="flex items-center gap-2">
              <TrendingUp size={24} />
              <h3 className="text-white">Revenue Prediction</h3>
            </div>
            <div className="text-4xl font-bold">$4.2M</div>
            <p className="text-sm opacity-90">
              Predicted for Q1 2026 based on current growth trajectory
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full bg-white/20">
                <div className="w-4/5 h-full rounded-full bg-white" />
              </div>
              <span className="text-sm">85% confidence</span>
            </div>
          </div>

          <div className="tassir-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Zap size={24} style={{ color: 'var(--tassir-purple)' }} />
              <h3 style={{ color: 'var(--tassir-navy)' }}>System Load Forecast</h3>
            </div>
            <div className="space-y-2">
              {['Next Hour', 'Next 4 Hours', 'Next 24 Hours'].map((period, idx) => (
                <div key={period} className="flex items-center justify-between">
                  <span style={{ color: 'var(--tassir-text-secondary)' }}>{period}</span>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: idx === 0 ? 'var(--tassir-success)' :
                                idx === 1 ? 'var(--tassir-warning)' :
                                'var(--tassir-error)',
                      color: 'white'
                    }}
                  >
                    {idx === 0 ? 'Low' : idx === 1 ? 'Medium' : 'High'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* AI Transparency */}
      <ComponentShowcase
        title="AI Transparency Banners"
        description="Clear communication about AI involvement"
        icon={AlertCircle}
      >
        <div className="space-y-4">
          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(66, 0, 166, 0.1)',
              border: '1px solid var(--tassir-purple)'
            }}
          >
            <Bot size={20} style={{ color: 'var(--tassir-purple)' }} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium" style={{ color: 'var(--tassir-purple)' }}>
                AI-Generated Content
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                This report was automatically generated by AI. Please review for accuracy 
                before making decisions.
              </p>
            </div>
          </div>

          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(66, 0, 166, 0.1)',
              border: '1px solid var(--tassir-purple)'
            }}
          >
            <Sparkles size={20} style={{ color: 'var(--tassir-purple)' }} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium" style={{ color: 'var(--tassir-purple)' }}>
                AI-Assisted Analysis
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                This analysis was enhanced with AI insights. Human review completed on Feb 6, 2026.
              </p>
            </div>
          </div>

          <div 
            className="p-4 rounded-lg flex items-start gap-3"
            style={{ 
              background: 'rgba(66, 0, 166, 0.1)',
              border: '1px solid var(--tassir-purple)'
            }}
          >
            <Brain size={20} style={{ color: 'var(--tassir-purple)' }} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--tassir-purple)' }}>
                AI Model Information
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
                Model: Enterprise Analytics v3.2 | Last trained: Jan 2026 | Accuracy: 94.2%
              </p>
              <button 
                className="mt-2 text-xs font-medium underline"
                style={{ color: 'var(--tassir-purple)' }}
              >
                Learn more about this AI model
              </button>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Confidence Indicators */}
      <ComponentShowcase
        title="Confidence Indicators"
        description="Visual representation of AI prediction confidence"
        icon={Target}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { level: 'High', value: 95, color: 'var(--tassir-success)' },
            { level: 'Medium', value: 72, color: 'var(--tassir-warning)' },
            { level: 'Low', value: 48, color: 'var(--tassir-error)' },
          ].map((item) => (
            <div key={item.level} className="tassir-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
                  {item.level} Confidence
                </span>
                <span className="text-2xl font-bold" style={{ color: item.color }}>
                  {item.value}%
                </span>
              </div>
              <div className="h-2 rounded-full" style={{ background: 'var(--tassir-section)' }}>
                <div 
                  className="h-full rounded-full transition-all"
                  style={{ 
                    width: `${item.value}%`,
                    background: item.color
                  }}
                />
              </div>
              <div className="flex items-center gap-2">
                <Bot size={16} style={{ color: 'var(--tassir-purple)' }} />
                <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                  AI Analysis Complete
                </span>
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>
    </div>
  );
}
