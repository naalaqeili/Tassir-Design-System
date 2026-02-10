import React from 'react';
import { AlertCircle, CheckCircle, AlertTriangle, Loader, Save, Check, X, ChevronRight } from 'lucide-react';

// 546. Validation Summary
export function ValidationSummary({
  errors,
  warnings
}: {
  errors?: Array<string | { field: string; message: string }>;
  warnings?: Array<string | { field: string; message: string }>;
}) {
  const hasErrors = errors && errors.length > 0;
  const hasWarnings = warnings && warnings.length > 0;

  if (!hasErrors && !hasWarnings) return null;

  return (
    <div className="space-y-3">
      {hasErrors && (
        <div
          className="p-4 rounded-lg"
          style={{
            background: 'var(--tassir-section)',
            border: '1px solid var(--tassir-error)'
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5" style={{ color: 'var(--tassir-error)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--tassir-error)' }}>
              {errors.length} {errors.length === 1 ? 'Error' : 'Errors'} Found
            </p>
          </div>
          <ul className="space-y-1 ml-7">
            {errors.map((error, index) => (
              <li key={index} className="text-xs" style={{ color: 'var(--tassir-error)' }}>
                {typeof error === 'string' ? error : `${error.field}: ${error.message}`}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasWarnings && (
        <div
          className="p-4 rounded-lg"
          style={{
            background: 'var(--tassir-section)',
            border: '1px solid var(--tassir-warning)'
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5" style={{ color: 'var(--tassir-warning)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--tassir-warning)' }}>
              {warnings.length} {warnings.length === 1 ? 'Warning' : 'Warnings'}
            </p>
          </div>
          <ul className="space-y-1 ml-7">
            {warnings.map((warning, index) => (
              <li key={index} className="text-xs" style={{ color: 'var(--tassir-warning)' }}>
                {typeof warning === 'string' ? warning : `${warning.field}: ${warning.message}`}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// 547. Error Summary Panel
export function ErrorSummaryPanel({ errors }: { errors: Array<{ field: string; message: string }> }) {
  if (errors.length === 0) return null;

  return (
    <div
      className="p-6 rounded-lg"
      style={{
        background: 'white',
        border: '2px solid var(--tassir-error)'
      }}
    >
      <div className="flex items-start gap-3 mb-4">
        <AlertCircle className="w-6 h-6 flex-shrink-0" style={{ color: 'var(--tassir-error)' }} />
        <div>
          <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--tassir-error)' }}>
            Form Validation Failed
          </h3>
          <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
            Please correct the following {errors.length} {errors.length === 1 ? 'error' : 'errors'} to continue:
          </p>
        </div>
      </div>
      <div className="space-y-2 ml-9">
        {errors.map((error, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-xs font-medium" style={{ color: 'var(--tassir-navy)' }}>
              {error.field}:
            </span>
            <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
              {error.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 548. Success Summary Panel
export function SuccessSummaryPanel({ message, details }: { message: string; details?: string[] }) {
  return (
    <div
      className="p-6 rounded-lg"
      style={{
        background: 'white',
        border: '2px solid var(--tassir-success)'
      }}
    >
      <div className="flex items-start gap-3">
        <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: 'var(--tassir-success)' }} />
        <div>
          <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--tassir-success)' }}>
            Success
          </h3>
          <p className="text-sm mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
            {message}
          </p>
          {details && details.length > 0 && (
            <ul className="space-y-1">
              {details.map((detail, index) => (
                <li key={index} className="text-xs flex items-center gap-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                  <Check className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
                  {detail}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// 549. Form Submission Loader
export function FormSubmissionLoader({ message = 'Submitting your form...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader className="w-8 h-8 mb-4 animate-spin" style={{ color: 'var(--tassir-navy)' }} />
      <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
        {message}
      </p>
    </div>
  );
}

// 550. Save Draft Indicator
export function SaveDraftIndicator({ saving, lastSaved }: { saving: boolean; lastSaved?: Date }) {
  return (
    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
      {saving ? (
        <>
          <Loader className="w-3 h-3 animate-spin" />
          Saving draft...
        </>
      ) : lastSaved ? (
        <>
          <Save className="w-3 h-3" />
          Draft saved at {lastSaved.toLocaleTimeString()}
        </>
      ) : (
        <>
          <Save className="w-3 h-3" />
          Not saved
        </>
      )}
    </div>
  );
}

// 551. Unsaved Changes Warning
export function UnsavedChangesWarning({ show, onSave, onDiscard }: { show: boolean; onSave: () => void; onDiscard: () => void }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="max-w-md w-full p-6 rounded-lg"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)'
        }}
      >
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 flex-shrink-0" style={{ color: 'var(--tassir-warning)' }} />
          <div>
            <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--tassir-navy)' }}>
              Unsaved Changes
            </h3>
            <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
              You have unsaved changes. Do you want to save them before leaving?
            </p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onDiscard}
            className="px-4 py-2 text-sm rounded-lg transition-colors"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            Discard
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 text-sm rounded-lg transition-all"
            style={{
              background: 'var(--tassir-navy)',
              color: 'white'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// 552. Form Reset Control
export function FormResetControl({ onReset }: { onReset: () => void }) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="px-4 py-2 text-sm rounded-lg transition-all"
      style={{
        background: 'white',
        border: '1px solid var(--tassir-glass-border)',
        color: 'var(--tassir-text-secondary)'
      }}
    >
      Reset Form
    </button>
  );
}

// 553. Form Cancel Action
export function FormCancelAction({ onCancel }: { onCancel: () => void }) {
  return (
    <button
      type="button"
      onClick={onCancel}
      className="px-4 py-2 text-sm rounded-lg transition-colors"
      style={{ color: 'var(--tassir-text-secondary)' }}
    >
      Cancel
    </button>
  );
}

// 554. Form Submit Action
export function FormSubmitAction({ submitting, label = 'Submit' }: { submitting?: boolean; label?: string }) {
  return (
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
      {label}
    </button>
  );
}

// 555. Form Review Screen
export function FormReviewScreen({
  data,
  onEdit,
  onSubmit
}: {
  data: Array<{ label: string; value: string }>;
  onEdit: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          Review Your Information
        </h2>
        <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          Please review the information below before submitting
        </p>
      </div>

      <div
        className="p-6 rounded-lg space-y-4"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)'
        }}
      >
        {data.map((item, index) => (
          <div key={index} className="flex items-start justify-between pb-4 border-b last:border-0" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
              {item.label}
            </span>
            <span className="text-sm text-right" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={onEdit}
          className="px-6 py-2.5 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        >
          Edit Information
        </button>
        <button
          onClick={onSubmit}
          className="px-6 py-2.5 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-navy)',
            color: 'white'
          }}
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
}

// 556. Confirmation Screen
export function ConfirmationScreen({
  title,
  message,
  details,
  onContinue
}: {
  title: string;
  message: string;
  details?: string[];
  onContinue: () => void;
}) {
  return (
    <div className="text-center py-12 space-y-6">
      <div className="flex justify-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'var(--tassir-success)' }}
        >
          <Check className="w-8 h-8 text-white" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
      </div>

      {details && details.length > 0 && (
        <div className="max-w-md mx-auto">
          <ul className="space-y-2 text-left">
            {details.map((detail, index) => (
              <li key={index} className="flex items-center gap-2 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <Check className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onContinue}
        className="px-6 py-2.5 text-sm rounded-lg transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        Continue
      </button>
    </div>
  );
}

// 557. Approval Screen
export function ApprovalScreen({
  title,
  details,
  onApprove,
  onReject
}: {
  title: string;
  details: Array<{ label: string; value: string }>;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          Review and approve the following information
        </p>
      </div>

      <div
        className="p-6 rounded-lg space-y-4"
        style={{
          background: 'white',
          border: '1px solid var(--tassir-glass-border)'
        }}
      >
        {details.map((item, index) => (
          <div key={index} className="flex items-start justify-between">
            <span className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
              {item.label}
            </span>
            <span className="text-sm text-right" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={onReject}
          className="px-6 py-2.5 text-sm rounded-lg transition-all"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-error)',
            color: 'var(--tassir-error)'
          }}
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          className="px-6 py-2.5 text-sm rounded-lg transition-all"
          style={{
            background: 'var(--tassir-success)',
            color: 'white'
          }}
        >
          Approve
        </button>
      </div>
    </div>
  );
}

// 558. Rejection Screen
export function RejectionScreen({
  title,
  reason,
  onClose
}: {
  title: string;
  reason: string;
  onClose: () => void;
}) {
  return (
    <div className="text-center py-12 space-y-6">
      <div className="flex justify-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'var(--tassir-error)' }}
        >
          <X className="w-8 h-8 text-white" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--tassir-text-secondary)' }}>
          {reason}
        </p>
      </div>

      <button
        onClick={onClose}
        className="px-6 py-2.5 text-sm rounded-lg transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        Close
      </button>
    </div>
  );
}

// 559. Escalation Screen
export function EscalationScreen({
  title,
  message,
  escalatedTo,
  onClose
}: {
  title: string;
  message: string;
  escalatedTo: string;
  onClose: () => void;
}) {
  return (
    <div className="text-center py-12 space-y-6">
      <div className="flex justify-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'var(--tassir-warning)' }}
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
        <div
          className="inline-block px-4 py-2 rounded-lg text-sm"
          style={{
            background: 'var(--tassir-section)',
            color: 'var(--tassir-navy)'
          }}
        >
          Escalated to: <strong>{escalatedTo}</strong>
        </div>
      </div>

      <button
        onClick={onClose}
        className="px-6 py-2.5 text-sm rounded-lg transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        Close
      </button>
    </div>
  );
}

// 560. Completion Screen
export function CompletionScreen({
  title,
  message,
  nextSteps,
  onFinish
}: {
  title: string;
  message: string;
  nextSteps?: string[];
  onFinish: () => void;
}) {
  return (
    <div className="text-center py-12 space-y-6">
      <div className="flex justify-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'var(--tassir-success)' }}
        >
          <Check className="w-10 h-10 text-white" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
          {message}
        </p>
      </div>

      {nextSteps && nextSteps.length > 0 && (
        <div className="max-w-md mx-auto">
          <h3 className="text-sm mb-3" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
            Next Steps:
          </h3>
          <ul className="space-y-2 text-left">
            {nextSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs"
                  style={{ background: 'var(--tassir-section)', color: 'var(--tassir-navy)' }}
                >
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onFinish}
        className="px-6 py-2.5 text-sm rounded-lg transition-all"
        style={{
          background: 'var(--tassir-navy)',
          color: 'white'
        }}
      >
        Finish
      </button>
    </div>
  );
}