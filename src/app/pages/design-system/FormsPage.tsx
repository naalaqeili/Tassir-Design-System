import { FileText, AlertCircle, CheckCircle2, Info } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function FormsPage() {
  const [textValue, setTextValue] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [radioValue, setRadioValue] = useState("option1");
  const [textareaValue, setTextareaValue] = useState("");

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Forms</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Comprehensive form inputs with validation, states, and accessibility features.
        </p>
      </div>

      {/* Text Inputs */}
      <ComponentShowcase
        title="Text Inputs"
        description="Standard text fields with multiple states and variants"
        icon={FileText}
      >
        <div className="space-y-6">
          {/* Basic Input */}
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Standard Input
            </label>
            <input
              type="text"
              placeholder="Enter text..."
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              className="w-full px-4 py-3 rounded-lg tassir-glass transition-all focus:outline-none focus:ring-2"
              style={{ 
                color: 'var(--tassir-text-primary)',
                borderColor: 'var(--tassir-glass-border)'
              }}
            />
          </div>

          {/* Input with Label and Helper */}
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Email Address
            </label>
            <input
              type="email"
              placeholder="user@example.com"
              className="w-full px-4 py-3 rounded-lg tassir-glass transition-all focus:outline-none focus:ring-2"
              style={{ 
                color: 'var(--tassir-text-primary)',
                borderColor: 'var(--tassir-glass-border)'
              }}
            />
            <small className="block mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              We'll never share your email with anyone else.
            </small>
          </div>

          {/* Success State */}
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Success State
            </label>
            <div className="relative">
              <input
                type="text"
                value="valid@email.com"
                readOnly
                className="w-full px-4 py-3 rounded-lg transition-all focus:outline-none"
                style={{ 
                  background: 'var(--tassir-glass-bg)',
                  border: '2px solid var(--tassir-success)',
                  color: 'var(--tassir-text-primary)'
                }}
              />
              <CheckCircle2 
                size={20} 
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--tassir-success)' }}
              />
            </div>
            <small className="block mt-1 flex items-center gap-1" style={{ color: 'var(--tassir-success)' }}>
              <CheckCircle2 size={14} />
              Email is valid
            </small>
          </div>

          {/* Error State */}
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Error State
            </label>
            <div className="relative">
              <input
                type="text"
                value="invalid-email"
                readOnly
                className="w-full px-4 py-3 rounded-lg transition-all focus:outline-none"
                style={{ 
                  background: 'var(--tassir-glass-bg)',
                  border: '2px solid var(--tassir-error)',
                  color: 'var(--tassir-text-primary)'
                }}
              />
              <AlertCircle 
                size={20} 
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--tassir-error)' }}
              />
            </div>
            <small className="block mt-1 flex items-center gap-1" style={{ color: 'var(--tassir-error)' }}>
              <AlertCircle size={14} />
              Please enter a valid email address
            </small>
          </div>

          {/* Warning State */}
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Warning State
            </label>
            <div className="relative">
              <input
                type="text"
                value="admin@company.com"
                readOnly
                className="w-full px-4 py-3 rounded-lg transition-all focus:outline-none"
                style={{ 
                  background: 'var(--tassir-glass-bg)',
                  border: '2px solid var(--tassir-warning)',
                  color: 'var(--tassir-text-primary)'
                }}
              />
              <Info 
                size={20} 
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--tassir-warning)' }}
              />
            </div>
            <small className="block mt-1 flex items-center gap-1" style={{ color: 'var(--tassir-warning)' }}>
              <Info size={14} />
              This email is already registered
            </small>
          </div>

          {/* Disabled State */}
          <div>
            <label 
              className="block text-sm font-medium mb-2 opacity-50"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Disabled Input
            </label>
            <input
              type="text"
              placeholder="This field is disabled"
              disabled
              className="w-full px-4 py-3 rounded-lg tassir-glass opacity-50 cursor-not-allowed"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>

          {/* Input Sizes */}
          <div className="space-y-3">
            <label 
              className="block text-sm font-medium"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Input Sizes
            </label>
            <input
              type="text"
              placeholder="Small input"
              className="w-full px-3 py-2 rounded-lg tassir-glass text-sm"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
            <input
              type="text"
              placeholder="Medium input (default)"
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
            <input
              type="text"
              placeholder="Large input"
              className="w-full px-5 py-4 rounded-lg tassir-glass text-lg"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>
        </div>
      </ComponentShowcase>

      {/* Select Inputs */}
      <ComponentShowcase
        title="Select Dropdowns"
        description="Dropdown selectors with multiple options"
        icon={FileText}
      >
        <div className="space-y-6">
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Country
            </label>
            <select
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
              className="w-full px-4 py-3 rounded-lg tassir-glass transition-all focus:outline-none focus:ring-2"
              style={{ color: 'var(--tassir-text-primary)' }}
            >
              <option value="">Select a country...</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
              <option value="de">Germany</option>
            </select>
          </div>

          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Department
            </label>
            <select
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            >
              <option>Engineering</option>
              <option>Operations</option>
              <option>Executive</option>
              <option>Human Resources</option>
              <option>Finance</option>
            </select>
          </div>
        </div>
      </ComponentShowcase>

      {/* Checkboxes and Radio Buttons */}
      <ComponentShowcase
        title="Checkboxes & Radio Buttons"
        description="Selection controls for single and multiple choices"
        icon={FileText}
      >
        <div className="space-y-8">
          {/* Checkboxes */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Checkboxes</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checkboxValue}
                  onChange={(e) => setCheckboxValue(e.target.checked)}
                  className="w-5 h-5 rounded transition-all cursor-pointer"
                  style={{ 
                    accentColor: 'var(--tassir-navy)'
                  }}
                />
                <span style={{ color: 'var(--tassir-text-primary)' }}>
                  I agree to the terms and conditions
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded transition-all cursor-pointer"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <span style={{ color: 'var(--tassir-text-primary)' }}>
                  Subscribe to newsletter
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer opacity-50">
                <input
                  type="checkbox"
                  disabled
                  className="w-5 h-5 rounded cursor-not-allowed"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <span style={{ color: 'var(--tassir-text-primary)' }}>
                  Disabled option
                </span>
              </label>
            </div>
          </div>

          {/* Radio Buttons */}
          <div>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>Radio Buttons</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="radioGroup"
                  value="option1"
                  checked={radioValue === "option1"}
                  onChange={(e) => setRadioValue(e.target.value)}
                  className="w-5 h-5 cursor-pointer"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <div>
                  <span className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>
                    Option 1
                  </span>
                  <small className="block" style={{ color: 'var(--tassir-text-muted)' }}>
                    This is the first option
                  </small>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="radioGroup"
                  value="option2"
                  checked={radioValue === "option2"}
                  onChange={(e) => setRadioValue(e.target.value)}
                  className="w-5 h-5 cursor-pointer"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <div>
                  <span className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>
                    Option 2
                  </span>
                  <small className="block" style={{ color: 'var(--tassir-text-muted)' }}>
                    This is the second option
                  </small>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="radioGroup"
                  value="option3"
                  checked={radioValue === "option3"}
                  onChange={(e) => setRadioValue(e.target.value)}
                  className="w-5 h-5 cursor-pointer"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <div>
                  <span className="font-medium" style={{ color: 'var(--tassir-text-primary)' }}>
                    Option 3
                  </span>
                  <small className="block" style={{ color: 'var(--tassir-text-muted)' }}>
                    This is the third option
                  </small>
                </div>
              </label>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      {/* Textarea */}
      <ComponentShowcase
        title="Text Area"
        description="Multi-line text inputs for longer content"
        icon={FileText}
      >
        <div className="space-y-6">
          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Description
            </label>
            <textarea
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
              placeholder="Enter your description here..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg tassir-glass transition-all focus:outline-none focus:ring-2 resize-none"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
            <small className="block mt-1" style={{ color: 'var(--tassir-text-muted)' }}>
              {textareaValue.length} / 500 characters
            </small>
          </div>

          <div>
            <label 
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Large Text Area
            </label>
            <textarea
              placeholder="Enter detailed information..."
              rows={8}
              className="w-full px-4 py-3 rounded-lg tassir-glass transition-all focus:outline-none focus:ring-2"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>
        </div>
      </ComponentShowcase>

      {/* Form Layout Examples */}
      <ComponentShowcase
        title="Form Layouts"
        description="Complete form examples with proper structure"
        icon={FileText}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vertical Form */}
          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Vertical Form</h3>
            
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Role
              </label>
              <select className="w-full px-4 py-3 rounded-lg tassir-glass" style={{ color: 'var(--tassir-text-primary)' }}>
                <option>Executive</option>
                <option>Manager</option>
                <option>Employee</option>
              </select>
            </div>

            <button 
              className="w-full px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              Submit
            </button>
          </div>

          {/* Horizontal Form */}
          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Horizontal Form</h3>
            
            <div className="flex items-center gap-4">
              <label className="w-1/3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                Username
              </label>
              <input
                type="text"
                placeholder="username"
                className="flex-1 px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="w-1/3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="flex-1 px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="w-1/3 text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                Remember
              </label>
              <div className="flex-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded"
                    style={{ accentColor: 'var(--tassir-navy)' }}
                  />
                  <span style={{ color: 'var(--tassir-text-secondary)' }}>
                    Keep me logged in
                  </span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all tassir-glass"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Cancel
              </button>
              <button 
                className="px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ background: 'var(--tassir-navy)', color: 'white' }}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
