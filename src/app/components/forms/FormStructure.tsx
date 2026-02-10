import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, HelpCircle, Loader, X, Check, ChevronRight } from 'lucide-react';

// 521. Form Container
export function FormContainer({
  children,
  onSubmit,
  className = ''
}: {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      className={`space-y-6 ${className}`}
    >
      {children}
    </form>
  );
}

// 522. Form Header
export function FormHeader({
  title,
  description,
  required
}: {
  title: string;
  description?: string;
  required?: boolean;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
        {title}
      </h2>
      {description && (
        <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {description}
        </p>
      )}
      {required && (
        <p className="text-xs mt-2" style={{ color: 'var(--tassir-text-muted)' }}>
          <span style={{ color: 'var(--tassir-error)' }}>*</span> indicates required field
        </p>
      )}
    </div>
  );
}

// 523. Form Footer
export function FormFooter({
  onCancel,
  onSave,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
  saveLabel = 'Save Draft',
  showSave = false,
  submitting = false
}: {
  onCancel?: () => void;
  onSave?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  saveLabel?: string;
  showSave?: boolean;
  submitting?: boolean;
}) {
  return (
    <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
      <div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg transition-colors"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            {cancelLabel}
          </button>
        )}
      </div>
      <div className="flex items-center gap-3">
        {showSave && onSave && (
          <button
            type="button"
            onClick={onSave}
            disabled={submitting}
            className="px-6 py-2.5 text-sm rounded-lg transition-all disabled:opacity-50"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          >
            {saveLabel}
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-6 py-2.5 text-sm rounded-lg transition-all disabled:opacity-50"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          {submitting && <Loader className="w-4 h-4 animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

// 524. Form Section
export function FormSection({
  title,
  description,
  children
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="pb-3 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
        <h3 className="text-lg mb-1" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h3>
        {description && (
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            {description}
          </p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

// 525. Form Group
export function FormGroup({
  children,
  columns = 1
}: {
  children: React.ReactNode;
  columns?: 1 | 2 | 3;
}) {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3'
  }[columns];

  return (
    <div className={`grid ${gridClass} gap-4`}>
      {children}
    </div>
  );
}

// 526. Inline Form
export function InlineForm({
  children,
  onSubmit
}: {
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
      className="flex items-end gap-3"
    >
      {children}
    </form>
  );
}

// 527. Multi-step Form
export function MultiStepForm({
  steps,
  currentStep,
  children,
  onSubmit
}: {
  steps: Array<{ id: string; title: string }>;
  currentStep: number;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
      className="space-y-6"
    >
      {/* Progress indicator */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all"
                style={{
                  background: index <= currentStep ? 'var(--tassir-navy)' : 'var(--tassir-section)',
                  color: index <= currentStep ? 'white' : 'var(--tassir-text-muted)',
                  fontWeight: 500
                }}
              >
                {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
              </div>
              <span
                className="text-xs mt-2 text-center"
                style={{
                  color: index === currentStep ? 'var(--tassir-navy)' : 'var(--tassir-text-secondary)',
                  fontWeight: index === currentStep ? 500 : 400
                }}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className="flex-1 h-0.5 mx-2"
                style={{
                  background: index < currentStep ? 'var(--tassir-navy)' : 'var(--tassir-section)'
                }}
              />
            )}
          </div>
        ))}
      </div>

      {children}
    </form>
  );
}

// 528. Wizard Form
export function WizardForm({
  children,
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  onSubmit
}: {
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (currentStep === totalSteps - 1) {
          onSubmit();
        } else {
          onNext();
        }
      }}
      className="space-y-6"
    >
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(((currentStep + 1) / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / totalSteps) * 100}%`,
              background: 'var(--tassir-navy)'
            }}
          />
        </div>
      </div>

      {children}

      <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
        <button
          type="button"
          onClick={onPrev}
          disabled={currentStep === 0}
          className="px-6 py-2.5 text-sm rounded-lg transition-all disabled:opacity-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          Previous
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          {currentStep === totalSteps - 1 ? 'Submit' : 'Next'}
        </button>
      </div>
    </form>
  );
}

// 529. Conditional Form
export function ConditionalForm({
  condition,
  children,
  fallback
}: {
  condition: boolean;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  return <>{condition ? children : fallback}</>;
}

// 530. Dynamic Form
export function DynamicFormField({
  fields
}: {
  fields: Array<{
    id: string;
    type: 'text' | 'email' | 'number' | 'select';
    label: string;
    required?: boolean;
  }>;
}) {
  return (
    <>
      {fields.map(field => (
        <div key={field.id} className="space-y-2">
          <label className="block text-sm" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            {field.label} {field.required && <span style={{ color: 'var(--tassir-error)' }}>*</span>}
          </label>
          <input
            type={field.type}
            name={field.id}
            required={field.required}
            className="w-full px-4 py-2.5 rounded-lg text-sm transition-all outline-none"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
      ))}
    </>
  );
}

// 531. Repeatable Field Group
export function RepeatableFieldGroup({
  fields,
  onAdd,
  onRemove,
  addLabel = 'Add Another'
}: {
  fields: Array<{ id: string; content: React.ReactNode }>;
  onAdd: () => void;
  onRemove: (id: string) => void;
  addLabel?: string;
}) {
  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="relative p-4 rounded-lg"
          style={{
            background: 'var(--tassir-section)',
            border: '1px solid var(--tassir-glass-border)'
          }}
        >
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => onRemove(field.id)}
              className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: 'white',
                color: 'var(--tassir-error)'
              }}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {field.content}
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className="w-full px-4 py-2.5 text-sm rounded-lg transition-all"
        style={{
          background: 'white',
          border: '1px dashed var(--tassir-glass-border)',
          color: 'var(--tassir-navy)'
        }}
      >
        + {addLabel}
      </button>
    </div>
  );
}

// 532. Dependent Fields
export function DependentFields({
  masterValue,
  dependentFields
}: {
  masterValue: string;
  dependentFields: Record<string, React.ReactNode>;
}) {
  return <>{dependentFields[masterValue]}</>;
}

// 533. Field Label
export function FieldLabel({
  label,
  required,
  optional,
  htmlFor
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
      {label}
      {required && <span style={{ color: 'var(--tassir-error)' }}> *</span>}
      {optional && <span style={{ color: 'var(--tassir-text-muted)' }}> (optional)</span>}
    </label>
  );
}

// 534. Required Field Indicator
export function RequiredFieldIndicator() {
  return <span style={{ color: 'var(--tassir-error)' }}>*</span>;
}

// 535. Optional Field Indicator
export function OptionalFieldIndicator() {
  return <span className="text-xs ml-2" style={{ color: 'var(--tassir-text-muted)' }}>(optional)</span>;
}

// 536. Helper Text
export function HelperText({ text }: { text: string }) {
  return (
    <p className="text-xs mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
      {text}
    </p>
  );
}

// 537. Tooltip Help
export function TooltipHelp({ text }: { text: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative inline-block ml-2">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="inline-flex"
      >
        <HelpCircle className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
      </button>
      {show && (
        <div
          className="absolute left-0 top-full mt-2 p-3 rounded-lg shadow-lg text-xs w-64 z-50"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          {text}
        </div>
      )}
    </div>
  );
}

// 538. Inline Validation Message
export function InlineValidationMessage({ message, type }: { message: string; type: 'error' | 'success' | 'warning' | 'info' }) {
  const styles = {
    error: { color: 'var(--tassir-error)', Icon: AlertCircle },
    success: { color: 'var(--tassir-success)', Icon: CheckCircle },
    warning: { color: 'var(--tassir-warning)', Icon: AlertTriangle },
    info: { color: 'var(--tassir-purple)', Icon: Info }
  };

  const { color, Icon } = styles[type];

  return (
    <div className="flex items-start gap-2 mt-2">
      <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
      <p className="text-xs" style={{ color }}>
        {message}
      </p>
    </div>
  );
}

// 539. Error Validation Message
export function ErrorValidationMessage({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 mt-2">
      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
      <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
        {message}
      </p>
    </div>
  );
}

// 540. Success Validation Message
export function SuccessValidationMessage({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 mt-2">
      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-success)' }} />
      <p className="text-xs" style={{ color: 'var(--tassir-success)' }}>
        {message}
      </p>
    </div>
  );
}

// 541. Warning Validation Message
export function WarningValidationMessage({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 mt-2">
      <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-warning)' }} />
      <p className="text-xs" style={{ color: 'var(--tassir-warning)' }}>
        {message}
      </p>
    </div>
  );
}

// 542. Field-level Validation
export function FieldValidation({
  valid,
  message
}: {
  valid: boolean;
  message?: string;
}) {
  if (!message) return null;

  return (
    <div className="flex items-start gap-2 mt-2">
      {valid ? (
        <>
          <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-success)' }} />
          <p className="text-xs" style={{ color: 'var(--tassir-success)' }}>
            {message}
          </p>
        </>
      ) : (
        <>
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
          <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
            {message}
          </p>
        </>
      )}
    </div>
  );
}

// 543. Form-level Validation
export function FormValidation({
  errors
}: {
  errors: Array<{ field: string; message: string }>;
}) {
  if (errors.length === 0) return null;

  return (
    <div
      className="p-4 rounded-lg space-y-2"
      style={{
        background: 'var(--tassir-section)',
        border: '1px solid var(--tassir-error)'
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <AlertCircle className="w-5 h-5" style={{ color: 'var(--tassir-error)' }} />
        <p className="text-sm" style={{ color: 'var(--tassir-error)', fontWeight: 500 }}>
          Please fix the following errors:
        </p>
      </div>
      <ul className="space-y-1 ml-7">
        {errors.map((error, index) => (
          <li key={index} className="text-xs" style={{ color: 'var(--tassir-error)' }}>
            <strong>{error.field}:</strong> {error.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

// 544. Async Validation
export function AsyncValidation({
  validating,
  valid,
  message
}: {
  validating: boolean;
  valid?: boolean;
  message?: string;
}) {
  return (
    <div className="flex items-start gap-2 mt-2">
      {validating ? (
        <>
          <Loader className="w-4 h-4 flex-shrink-0 mt-0.5 animate-spin" style={{ color: 'var(--tassir-purple)' }} />
          <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            Validating...
          </p>
        </>
      ) : valid !== undefined ? (
        <>
          {valid ? (
            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-success)' }} />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
          )}
          {message && (
            <p className="text-xs" style={{ color: valid ? 'var(--tassir-success)' : 'var(--tassir-error)' }}>
              {message}
            </p>
          )}
        </>
      ) : null}
    </div>
  );
}

// 545. Server-side Validation Message
export function ServerValidationMessage({ message }: { message: string }) {
  return (
    <div
      className="flex items-start gap-2 p-3 rounded-lg"
      style={{
        background: 'var(--tassir-section)',
        border: '1px solid var(--tassir-error)'
      }}
    >
      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
      <div>
        <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--tassir-error)' }}>
          Server Error
        </p>
        <p className="text-xs" style={{ color: 'var(--tassir-error)' }}>
          {message}
        </p>
      </div>
    </div>
  );
}

// Continue to next file for remaining components...
