import { useState } from "react";
import { Check, X } from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";

export interface WizardStep {
  id: string;
  title: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
  validate?: () => boolean | Promise<boolean>;
}

interface MultiStepWizardProps {
  steps: WizardStep[];
  onComplete: () => void;
  onCancel?: () => void;
  completedSteps?: string[];
  currentStepOverride?: number;
}

export function MultiStepWizard({
  steps,
  onComplete,
  onCancel,
  completedSteps = [],
  currentStepOverride
}: MultiStepWizardProps) {
  const [currentStep, setCurrentStep] = useState(currentStepOverride ?? 0);
  const [completed, setCompleted] = useState<Set<string>>(new Set(completedSteps));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const step = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = async () => {
    if (step.validate) {
      const isValid = await step.validate();
      if (!isValid) {
        setErrors({ [step.id]: 'Please complete all required fields' });
        return;
      }
    }

    setCompleted(prev => new Set([...prev, step.id]));
    setErrors({});

    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleStepClick = (index: number) => {
    // Only allow navigation to completed steps or current step
    const targetStep = steps[index];
    if (completed.has(targetStep.id) || index <= currentStep) {
      setCurrentStep(index);
      setErrors({});
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((s, index) => {
            const Icon = s.icon;
            const isCompleted = completed.has(s.id);
            const isCurrent = index === currentStep;
            const isClickable = completed.has(s.id) || index <= currentStep;

            return (
              <div key={s.id} className="flex items-center flex-1">
                <button
                  onClick={() => handleStepClick(index)}
                  disabled={!isClickable}
                  className={`flex flex-col items-center gap-2 ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  {/* Step Circle */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isCurrent ? 'ring-4' : ''
                    }`}
                    style={{
                      background: isCompleted
                        ? 'linear-gradient(135deg, var(--tassir-navy) 0%, var(--tassir-purple) 100%)'
                        : isCurrent
                        ? 'var(--tassir-navy)'
                        : 'rgba(15, 29, 74, 0.1)',
                      ringColor: isCurrent ? 'rgba(15, 29, 74, 0.2)' : undefined,
                    }}
                  >
                    {isCompleted ? (
                      <Check className="w-6 h-6" style={{ color: 'white' }} />
                    ) : Icon ? (
                      <Icon 
                        className="w-6 h-6" 
                        style={{ color: isCurrent ? 'white' : 'var(--tassir-text-muted)' }} 
                      />
                    ) : (
                      <span
                        className="text-lg"
                        style={{
                          color: isCurrent ? 'white' : 'var(--tassir-text-muted)',
                          fontWeight: 600,
                        }}
                      >
                        {index + 1}
                      </span>
                    )}
                  </div>

                  {/* Step Label */}
                  <div className="text-center">
                    <div
                      className="text-sm mb-0.5"
                      style={{
                        color: isCurrent ? 'var(--tassir-navy)' : 'var(--tassir-text-muted)',
                        fontWeight: isCurrent ? 600 : 500,
                      }}
                    >
                      {s.title}
                    </div>
                    {s.description && (
                      <div
                        className="text-xs"
                        style={{ color: 'var(--tassir-text-muted)' }}
                      >
                        {s.description}
                      </div>
                    )}
                  </div>
                </button>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className="flex-1 h-0.5 mx-4 mt-[-40px]"
                    style={{
                      background: isCompleted
                        ? 'var(--tassir-navy)'
                        : 'rgba(15, 29, 74, 0.1)',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <GlassCard className="mb-6">
        <div className="p-8">
          <div className="mb-6">
            <h2
              className="text-2xl mb-2"
              style={{
                color: 'var(--tassir-navy)',
                fontWeight: 700,
              }}
            >
              {step.title}
            </h2>
            {step.description && (
              <p
                className="text-base"
                style={{ color: 'var(--tassir-text-secondary)' }}
              >
                {step.description}
              </p>
            )}
          </div>

          {/* Error Message */}
          {errors[step.id] && (
            <div
              className="mb-6 p-4 rounded-xl flex items-start gap-3"
              style={{
                background: 'rgba(220, 38, 38, 0.1)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
              }}
            >
              <X className="w-5 h-5 flex-shrink-0" style={{ color: '#dc2626' }} />
              <div>
                <div
                  className="text-sm mb-1"
                  style={{ color: '#dc2626', fontWeight: 600 }}
                >
                  Validation Error
                </div>
                <div className="text-sm" style={{ color: '#dc2626' }}>
                  {errors[step.id]}
                </div>
              </div>
            </div>
          )}

          {/* Step Content */}
          <div>{step.content}</div>
        </div>
      </GlassCard>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <div>
          {onCancel && (
            <TassirButton variant="ghost" onClick={onCancel}>
              Cancel
            </TassirButton>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!isFirstStep && (
            <TassirButton variant="secondary" onClick={handleBack}>
              Back
            </TassirButton>
          )}
          <TassirButton variant="primary" onClick={handleNext}>
            {isLastStep ? 'Complete' : 'Next'}
          </TassirButton>
        </div>
      </div>
    </div>
  );
}
