import React, { useState } from 'react';
import { 
  Sparkles, AlertCircle, CheckCircle, Info, TrendingUp, Shield, 
  Eye, Lock, Database, Brain, ThumbsUp, ThumbsDown, RefreshCw,
  X, Check, ChevronRight, FileText, Users, Settings
} from 'lucide-react';

// AI components use purple (#4200A6) as the primary color

// 561. AI Suggestion Field
export function AISuggestionField({
  label,
  value,
  suggestion,
  onAccept,
  onReject,
  required
}: {
  label: string;
  value: string;
  suggestion: string;
  onAccept: () => void;
  onReject: () => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
      </label>
      <div
        className="p-4 rounded-lg space-y-3"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-purple)'
        }}
      >
        <div className="flex items-start gap-2">
          <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
          <div className="flex-1">
            <p className="text-xs mb-1" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
              AI Suggestion
            </p>
            <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              {suggestion}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAccept}
            className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'var(--tassir-purple)',
              color: 'white'
            }}
          >
            Accept
          </button>
          <button
            type="button"
            onClick={onReject}
            className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-text-secondary)'
            }}
          >
            Reject
          </button>
        </div>
      </div>
      <input
        type="text"
        value={value}
        readOnly
        className="w-full px-4 py-2.5 rounded-lg text-sm"
        style={{
          background: 'var(--tassir-section)',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-text-secondary)'
        }}
      />
    </div>
  );
}

// 562. AI Auto-fill Field
export function AIAutoFillField({
  label,
  value,
  onChange,
  autoFillValue,
  onAutoFill,
  required
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoFillValue: string;
  onAutoFill: () => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        {label} {required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2.5 pr-32 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
        {autoFillValue && !value && (
          <button
            type="button"
            onClick={onAutoFill}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 px-3 py-1.5 text-xs rounded transition-all"
            style={{
              background: 'var(--tassir-purple)',
              color: 'white'
            }}
          >
            <Sparkles className="w-3 h-3" />
            Auto-fill
          </button>
        )}
      </div>
    </div>
  );
}

// 563. AI Validation Hint
export function AIValidationHint({ hint }: { hint: string }) {
  return (
    <div className="flex items-start gap-2 mt-2 p-3 rounded-lg" style={{ background: 'rgba(66, 0, 166, 0.05)' }}>
      <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
      <p className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
        <strong>AI Hint:</strong> {hint}
      </p>
    </div>
  );
}

// 564. AI Confidence Indicator
export function AIConfidenceIndicator({ confidence }: { confidence: number }) {
  const getColor = (conf: number) => {
    if (conf >= 80) return 'var(--tassir-success)';
    if (conf >= 50) return 'var(--tassir-warning)';
    return 'var(--tassir-error)';
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
            AI Confidence
          </span>
          <span className="text-xs font-medium" style={{ color: getColor(confidence) }}>
            {confidence}%
          </span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${confidence}%`,
              background: getColor(confidence)
            }}
          />
        </div>
      </div>
      <TrendingUp className="w-4 h-4" style={{ color: getColor(confidence) }} />
    </div>
  );
}

// 565. AI Explanation Tooltip
export function AIExplanationTooltip({ explanation }: { explanation: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative inline-block ml-2">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="inline-flex"
      >
        <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
      </button>
      {show && (
        <div
          className="absolute left-0 top-full mt-2 p-3 rounded-lg shadow-lg text-xs w-64 z-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-purple)',
            color: 'var(--tassir-navy)'
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <strong style={{ color: 'var(--tassir-purple)' }}>AI Explanation</strong>
          </div>
          {explanation}
        </div>
      )}
    </div>
  );
}

// 566. AI Recommendation Panel
export function AIRecommendationPanel({
  title,
  recommendations,
  onSelect
}: {
  title: string;
  recommendations: Array<{ id: string; text: string; confidence: number }>;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
        <h4 className="text-sm font-medium" style={{ color: 'var(--tassir-purple)' }}>
          {title}
        </h4>
      </div>
      <div className="space-y-2">
        {recommendations.map(rec => (
          <button
            key={rec.id}
            type="button"
            onClick={() => onSelect(rec.id)}
            className="w-full text-left p-3 rounded-lg transition-all"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)'
            }}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className="text-sm flex-1" style={{ color: 'var(--tassir-navy)' }}>
                {rec.text}
              </p>
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: 'var(--tassir-purple)',
                  color: 'white'
                }}
              >
                {rec.confidence}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// 567. AI Prediction Field
export function AIPredictionField({
  label,
  prediction,
  actualValue,
  onChange,
  confidence
}: {
  label: string;
  prediction: string;
  actualValue: string;
  onChange: (value: string) => void;
  confidence: number;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        {label}
      </label>
      <div className="space-y-2">
        <div
          className="p-3 rounded-lg"
          style={{
            background: 'rgba(66, 0, 166, 0.05)',
            border: '1px solid var(--tassir-purple)'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
              AI Prediction
            </span>
            <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
              {confidence}% confident
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
            {prediction}
          </p>
        </div>
        <input
          type="text"
          value={actualValue}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Override AI prediction"
          className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>
    </div>
  );
}

// 568. AI Risk Warning
export function AIRiskWarning({ risk, severity }: { risk: string; severity: 'low' | 'medium' | 'high' }) {
  const colors = {
    low: 'var(--tassir-warning)',
    medium: 'var(--tassir-orange)',
    high: 'var(--tassir-error)'
  };

  return (
    <div
      className="flex items-start gap-3 p-4 rounded-lg"
      style={{
        background: 'white',
        border: `1px solid ${colors[severity]}`
      }}
    >
      <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: colors[severity] }} />
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
          <p className="text-sm font-medium" style={{ color: colors[severity] }}>
            AI Risk Assessment: {severity.charAt(0).toUpperCase() + severity.slice(1)}
          </p>
        </div>
        <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
          {risk}
        </p>
      </div>
    </div>
  );
}

// 569. AI Bias Disclosure
export function AIBiasDisclosure({ message }: { message: string }) {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-lg"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <Shield className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
      <div>
        <p className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
          Bias Awareness
        </p>
        <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
      </div>
    </div>
  );
}

// 570. AI Confidence Score
export function AIConfidenceScore({ score, label }: { score: number; label?: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
      style={{
        background: 'var(--tassir-purple)',
        color: 'white'
      }}
    >
      <Sparkles className="w-3 h-3" />
      {label || 'Confidence'}: {score}%
    </div>
  );
}

// 571. Explainable AI Panel
export function ExplainableAIPanel({
  factors
}: {
  factors: Array<{ factor: string; impact: number; description: string }>;
}) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
        <h4 className="text-sm font-medium" style={{ color: 'var(--tassir-purple)' }}>
          Why AI Made This Decision
        </h4>
      </div>
      <div className="space-y-3">
        {factors.map((factor, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium" style={{ color: 'var(--tassir-navy)' }}>
                {factor.factor}
              </span>
              <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
                {factor.impact}% impact
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden mb-1" style={{ background: 'var(--tassir-section)' }}>
              <div
                className="h-full"
                style={{
                  width: `${factor.impact}%`,
                  background: 'var(--tassir-purple)'
                }}
              />
            </div>
            <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
              {factor.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 572. AI Override Control
export function AIOverrideControl({
  aiValue,
  userValue,
  onOverride,
  overridden
}: {
  aiValue: string;
  userValue: string;
  onOverride: (value: string) => void;
  overridden: boolean;
}) {
  return (
    <div className="space-y-3">
      <div
        className="p-3 rounded-lg"
        style={{
          background: overridden ? 'var(--tassir-section)' : 'rgba(66, 0, 166, 0.05)',
          border: `1px solid ${overridden ? 'var(--tassir-glass-border)' : 'var(--tassir-purple)'}`,
          opacity: overridden ? 0.6 : 1
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
            AI Recommendation
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          {aiValue}
        </p>
      </div>
      
      {overridden && (
        <div
          className="p-3 rounded-lg"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-navy)'
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
            <span className="text-xs" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              Manual Override
            </span>
          </div>
          <input
            type="text"
            value={userValue}
            onChange={(e) => onOverride(e.target.value)}
            className="w-full px-3 py-2 rounded text-sm outline-none"
            style={{
              background: 'var(--tassir-section)',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
      )}
    </div>
  );
}

// 573-574. Accept/Reject AI Suggestion
export function AcceptAISuggestion({ onAccept }: { onAccept: () => void }) {
  return (
    <button
      type="button"
      onClick={onAccept}
      className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
      style={{
        background: 'var(--tassir-purple)',
        color: 'white'
      }}
    >
      <Check className="w-4 h-4" />
      Accept AI Suggestion
    </button>
  );
}

export function RejectAISuggestion({ onReject }: { onReject: () => void }) {
  return (
    <button
      type="button"
      onClick={onReject}
      className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        color: 'var(--tassir-text-secondary)'
      }}
    >
      <X className="w-4 h-4" />
      Reject
    </button>
  );
}

// 575. AI Audit Log Entry
export function AIAuditLogEntry({
  timestamp,
  action,
  decision,
  confidence
}: {
  timestamp: Date;
  action: string;
  decision: string;
  confidence: number;
}) {
  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg"
      style={{
        background: 'var(--tassir-section)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium" style={{ color: 'var(--tassir-navy)' }}>
            {action}
          </span>
          <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            {timestamp.toLocaleTimeString()}
          </span>
        </div>
        <p className="text-xs mb-1" style={{ color: 'var(--tassir-text-secondary)' }}>
          {decision}
        </p>
        <span className="text-xs" style={{ color: 'var(--tassir-purple)' }}>
          Confidence: {confidence}%
        </span>
      </div>
    </div>
  );
}

// 576. AI Traceability Link
export function AITraceabilityLink({ modelVersion, onClick }: { modelVersion: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-xs transition-colors"
      style={{ color: 'var(--tassir-purple)' }}
    >
      <FileText className="w-3 h-3" />
      Model v{modelVersion} <ChevronRight className="w-3 h-3" />
    </button>
  );
}

// 577. AI Consent Notice
export function AIConsentNotice({ onAccept, onDecline }: { onAccept: () => void; onDecline: () => void }) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-start gap-3">
        <Sparkles className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
        <div>
          <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
            AI-Assisted Processing
          </h4>
          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            This form uses AI to provide suggestions and validate your inputs. Your data will be processed by our AI system.
            Do you consent to AI-assisted processing?
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAccept}
          className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-purple)',
            color: 'white'
          }}
        >
          I Consent
        </button>
        <button
          type="button"
          onClick={onDecline}
          className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-text-secondary)'
          }}
        >
          Decline
        </button>
      </div>
    </div>
  );
}

// 578. AI Transparency Banner
export function AITransparencyBanner() {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-lg mb-6"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <Eye className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
      <div>
        <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
          AI Transparency Notice
        </h4>
        <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
          This form uses AI technology to assist with data entry and validation. All AI decisions are reviewable and can be
          overridden. Your data is processed securely and in compliance with data protection regulations.
        </p>
      </div>
    </div>
  );
}

// 579. AI Data Source Info
export function AIDataSourceInfo({ sources }: { sources: string[] }) {
  return (
    <div
      className="p-3 rounded-lg"
      style={{
        background: 'var(--tassir-section)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Database className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
        <span className="text-xs font-medium" style={{ color: 'var(--tassir-purple)' }}>
          AI Data Sources
        </span>
      </div>
      <ul className="space-y-1">
        {sources.map((source, index) => (
          <li key={index} className="text-xs flex items-center gap-2" style={{ color: 'var(--tassir-text-secondary)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--tassir-purple)' }} />
            {source}
          </li>
        ))}
      </ul>
    </div>
  );
}

// 580. AI Learning Indicator
export function AILearningIndicator({ learning }: { learning: boolean }) {
  return (
    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tassir-purple)' }}>
      <Brain className="w-4 h-4" />
      {learning ? (
        <>
          <RefreshCw className="w-3 h-3 animate-spin" />
          AI is learning from this interaction
        </>
      ) : (
        'AI feedback recorded'
      )}
    </div>
  );
}

// 581-582. AI Feedback
export function AIFeedbackInput({ onSubmit }: { onSubmit: (feedback: string) => void }) {
  const [feedback, setFeedback] = useState('');

  return (
    <div className="space-y-2">
      <label className="block text-xs" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
        Provide feedback on AI suggestion
      </label>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Help us improve our AI..."
        rows={3}
        className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      />
      <button
        type="button"
        onClick={() => {
          onSubmit(feedback);
          setFeedback('');
        }}
        className="px-4 py-2 text-sm rounded-lg transition-all"
        style={{
          background: 'var(--tassir-purple)',
          color: 'white'
        }}
      >
        Submit Feedback
      </button>
    </div>
  );
}

export function AIFeedbackRating({ onRate }: { onRate: (rating: 'positive' | 'negative') => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        Was this AI suggestion helpful?
      </span>
      <button
        type="button"
        onClick={() => onRate('positive')}
        className="p-1.5 rounded transition-all hover:bg-opacity-80"
        style={{ background: 'var(--tassir-section)' }}
      >
        <ThumbsUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
      </button>
      <button
        type="button"
        onClick={() => onRate('negative')}
        className="p-1.5 rounded transition-all hover:bg-opacity-80"
        style={{ background: 'var(--tassir-section)' }}
      >
        <ThumbsDown className="w-4 h-4" style={{ color: 'var(--tassir-error)' }} />
      </button>
    </div>
  );
}

// 583. AI Correction Input
export function AICorrectionInput({
  aiValue,
  onCorrect
}: {
  aiValue: string;
  onCorrect: (correctedValue: string) => void;
}) {
  const [correction, setCorrection] = useState('');

  return (
    <div className="space-y-2">
      <div
        className="p-3 rounded-lg"
        style={{
          background: 'rgba(66, 0, 166, 0.05)',
          border: '1px solid var(--tassir-purple)'
        }}
      >
        <span className="text-xs" style={{ color: 'var(--tassir-purple)', fontWeight: 500 }}>
          AI Suggested:
        </span>
        <p className="text-sm mt-1" style={{ color: 'var(--tassir-navy)' }}>
          {aiValue}
        </p>
      </div>
      <input
        type="text"
        value={correction}
        onChange={(e) => setCorrection(e.target.value)}
        placeholder="Enter correct value"
        className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      />
      <button
        type="button"
        onClick={() => onCorrect(correction)}
        disabled={!correction}
        className="w-full px-4 py-2 text-sm rounded-lg transition-all disabled:opacity-50"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        Submit Correction
      </button>
    </div>
  );
}

// 584. AI Re-train Trigger
export function AIRetrainTrigger({ onRetrain }: { onRetrain: () => void }) {
  return (
    <button
      type="button"
      onClick={onRetrain}
      className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
      style={{
        background: 'var(--tassir-purple)',
        color: 'white'
      }}
    >
      <RefreshCw className="w-4 h-4" />
      Trigger AI Retraining
    </button>
  );
}

// 585. AI Review Workflow
export function AIReviewWorkflow({
  stage,
  stages
}: {
  stage: number;
  stages: string[];
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-3">
        <Settings className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
        <h4 className="text-sm font-medium" style={{ color: 'var(--tassir-purple)' }}>
          AI Review Process
        </h4>
      </div>
      <div className="space-y-2">
        {stages.map((stageName, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-2 rounded"
            style={{
              background: index <= stage ? 'rgba(66, 0, 166, 0.05)' : 'var(--tassir-section)'
            }}
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
              style={{
                background: index < stage ? 'var(--tassir-success)' : index === stage ? 'var(--tassir-purple)' : 'var(--tassir-section)',
                color: index <= stage ? 'white' : 'var(--tassir-text-muted)'
              }}
            >
              {index < stage ? <Check className="w-4 h-4" /> : index + 1}
            </div>
            <span
              className="text-sm"
              style={{
                color: index === stage ? 'var(--tassir-purple)' : 'var(--tassir-text-secondary)',
                fontWeight: index === stage ? 500 : 400
              }}
            >
              {stageName}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 586. AI Approval Gate
export function AIApprovalGate({
  passed,
  message,
  onOverride
}: {
  passed: boolean;
  message: string;
  onOverride?: () => void;
}) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: passed ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
        border: `1px solid ${passed ? 'var(--tassir-success)' : 'var(--tassir-error)'}`
      }}
    >
      <div className="flex items-start gap-3">
        {passed ? (
          <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
        ) : (
          <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-error)' }} />
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <h4 className="text-sm font-medium" style={{ color: passed ? 'var(--tassir-success)' : 'var(--tassir-error)' }}>
              AI {passed ? 'Approved' : 'Review Required'}
            </h4>
          </div>
          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            {message}
          </p>
        </div>
      </div>
      {!passed && onOverride && (
        <button
          type="button"
          onClick={onOverride}
          className="w-full px-4 py-2 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          Manual Override
        </button>
      )}
    </div>
  );
}

// 587-591. AI States
export function AIFallbackInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
        <AlertTriangle className="w-4 h-4" style={{ color: 'var(--tassir-warning)' }} />
        {label} (AI Unavailable)
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-warning)',
          color: 'var(--tassir-navy)'
        }}
      />
    </div>
  );
}

export function AIDisabledState({ message }: { message: string }) {
  return (
    <div
      className="flex items-center gap-2 p-3 rounded-lg opacity-60"
      style={{
        background: 'var(--tassir-section)',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <Lock className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
      <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
        {message}
      </span>
    </div>
  );
}

export function AIErrorState({ error }: { error: string }) {
  return (
    <div
      className="flex items-start gap-2 p-3 rounded-lg"
      style={{
        background: 'rgba(239, 68, 68, 0.05)',
        border: '1px solid var(--tassir-error)'
      }}
    >
      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
      <div>
        <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--tassir-error)' }}>
          AI Processing Error
        </p>
        <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
          {error}
        </p>
      </div>
    </div>
  );
}

export function AIConfidenceWarning({ confidence }: { confidence: number }) {
  return (
    <div
      className="flex items-start gap-2 p-3 rounded-lg"
      style={{
        background: 'rgba(245, 158, 11, 0.05)',
        border: '1px solid var(--tassir-warning)'
      }}
    >
      <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-warning)' }} />
      <p className="text-xs" style={{ color: 'var(--tassir-warning)' }}>
        Low AI confidence ({confidence}%). Please review this suggestion carefully.
      </p>
    </div>
  );
}

export function AIUncertaintyIndicator({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tassir-purple)' }}>
      <Info className="w-4 h-4" />
      {message}
    </div>
  );
}

// 592. AI Manual Override
export function AIManualOverride({ onOverride }: { onOverride: () => void }) {
  return (
    <button
      type="button"
      onClick={onOverride}
      className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-navy)',
        color: 'var(--tassir-navy)'
      }}
    >
      <Users className="w-4 h-4" />
      Manual Override
    </button>
  );
}

// 593. AI Human-in-the-loop Panel
export function AIHumanInTheLoopPanel({
  aiDecision,
  requiresReview,
  onApprove,
  onReject
}: {
  aiDecision: string;
  requiresReview: boolean;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Users className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <h4 className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
          Human Review Required
        </h4>
      </div>
      <div
        className="p-3 rounded-lg"
        style={{
          background: 'rgba(66, 0, 166, 0.05)',
          border: '1px solid var(--tassir-purple)'
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
          <span className="text-xs font-medium" style={{ color: 'var(--tassir-purple)' }}>
            AI Decision
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
          {aiDecision}
        </p>
      </div>
      {requiresReview && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReject}
            className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-error)',
              color: 'var(--tassir-error)'
            }}
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onApprove}
            className="flex-1 px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'var(--tassir-success)',
              color: 'white'
            }}
          >
            Approve
          </button>
        </div>
      )}
    </div>
  );
}

// 594-600. AI Summary and Governance
export function AIDecisionSummary({ decisions }: { decisions: Array<{ field: string; decision: string; confidence: number }> }) {
  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
        <h4 className="text-sm font-medium" style={{ color: 'var(--tassir-purple)' }}>
          AI Decision Summary
        </h4>
      </div>
      <div className="space-y-2">
        {decisions.map((decision, index) => (
          <div key={index} className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--tassir-navy)' }}>
                {decision.field}
              </p>
              <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                {decision.decision}
              </p>
            </div>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{
                background: 'var(--tassir-purple)',
                color: 'white'
              }}
            >
              {decision.confidence}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AIRecommendationReason({ reason }: { reason: string }) {
  return (
    <div
      className="p-3 rounded-lg"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Brain className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
        <span className="text-xs font-medium" style={{ color: 'var(--tassir-purple)' }}>
          Why AI Recommends This
        </span>
      </div>
      <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
        {reason}
      </p>
    </div>
  );
}

export function AIExplainabilityModal({ show, onClose, explanation }: { show: boolean; onClose: () => void; explanation: string }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="max-w-2xl w-full p-6 rounded-lg"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-purple)'
        }}
      >
        <div className="flex items-start gap-3 mb-4">
          <Brain className="w-6 h-6 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
          <div className="flex-1">
            <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
              AI Decision Explanation
            </h3>
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              {explanation}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded transition-colors"
            style={{ color: 'var(--tassir-text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AIConfidenceModal({ show, onClose, confidence, factors }: { show: boolean; onClose: () => void; confidence: number; factors: string[] }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="max-w-xl w-full p-6 rounded-lg"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-purple)'
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6" style={{ color: 'var(--tassir-purple)' }} />
            <h3 className="text-lg font-medium" style={{ color: 'var(--tassir-purple)' }}>
              AI Confidence Analysis
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded transition-colors"
            style={{ color: 'var(--tassir-text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm" style={{ color: 'var(--tassir-navy)' }}>
              Overall Confidence
            </span>
            <span className="text-lg font-medium" style={{ color: 'var(--tassir-purple)' }}>
              {confidence}%
            </span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
            <div
              className="h-full"
              style={{
                width: `${confidence}%`,
                background: 'var(--tassir-purple)'
              }}
            />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
            Contributing Factors:
          </h4>
          <ul className="space-y-1">
            {factors.map((factor, index) => (
              <li key={index} className="flex items-center gap-2 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                <Check className="w-3 h-3" style={{ color: 'var(--tassir-purple)' }} />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AIEthicsDisclosure() {
  return (
    <div
      className="p-4 rounded-lg"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-start gap-3">
        <Shield className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
        <div>
          <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
            AI Ethics & Fairness
          </h4>
          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            Our AI system is designed to be fair, transparent, and unbiased. We regularly audit our models for fairness
            and ensure decisions can be explained and reviewed by human operators.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AIGovernanceNotice() {
  return (
    <div
      className="p-4 rounded-lg"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)'
      }}
    >
      <div className="flex items-start gap-3">
        <Settings className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
        <div>
          <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
            AI Governance
          </h4>
          <p className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
            This AI system operates under strict governance policies. All decisions are logged, auditable, and subject to
            human review. Compliance with regulatory standards is maintained at all times.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AIAccountabilityStatement() {
  return (
    <div
      className="p-4 rounded-lg"
      style={{
        background: 'rgba(66, 0, 166, 0.05)',
        border: '1px solid var(--tassir-purple)'
      }}
    >
      <div className="flex items-start gap-3">
        <Users className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--tassir-purple)' }} />
        <div>
          <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--tassir-purple)' }}>
            Accountability & Responsibility
          </h4>
          <p className="text-xs mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
            While AI assists in this process, final accountability rests with human decision-makers. All AI recommendations
            can be reviewed, overridden, and escalated as needed.
          </p>
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            Questions or concerns? Contact your system administrator.
          </p>
        </div>
      </div>
    </div>
  );
}
