import { Lock, Eye, EyeOff, Shield, Key } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const getPasswordStrength = (pwd: string) => {
    if (pwd.length === 0) return { strength: 0, label: '' };
    if (pwd.length < 6) return { strength: 25, label: 'Weak' };
    if (pwd.length < 10) return { strength: 50, label: 'Fair' };
    if (pwd.length < 14) return { strength: 75, label: 'Good' };
    return { strength: 100, label: 'Strong' };
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Authentication</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Login, registration, and security components for government-grade authentication.
        </p>
      </div>

      <ComponentShowcase title="Login Forms" description="Secure authentication interfaces" icon={Lock}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="tassir-card p-8 space-y-6">
            <div className="text-center mb-6">
              <div 
                className="w-16 h-16 rounded-lg mx-auto mb-4 flex items-center justify-center"
                style={{ background: 'var(--tassir-navy)' }}
              >
                <Lock size={32} color="white" />
              </div>
              <h3 style={{ color: 'var(--tassir-navy)' }}>Secure Login</h3>
              <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Enter your credentials to access the system
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="admin@agency.gov"
                className="w-full px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-lg tassir-glass"
                  style={{ color: 'var(--tassir-text-primary)' }}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  style={{ color: 'var(--tassir-text-secondary)' }}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded"
                  style={{ accentColor: 'var(--tassir-navy)' }}
                />
                <span style={{ color: 'var(--tassir-text-secondary)' }}>Remember me</span>
              </label>
              <a href="#" className="hover:underline" style={{ color: 'var(--tassir-navy)' }}>
                Forgot password?
              </a>
            </div>

            <button 
              className="w-full px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              Sign In
            </button>

            <div 
              className="text-center p-3 rounded-lg flex items-center gap-2 justify-center"
              style={{ background: 'var(--tassir-section)' }}
            >
              <Shield size={16} style={{ color: 'var(--tassir-success)' }} />
              <span className="text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                Protected by government-grade encryption
              </span>
            </div>
          </div>

          <div className="tassir-card p-8 space-y-6">
            <div className="text-center mb-6">
              <div 
                className="w-16 h-16 rounded-lg mx-auto mb-4 flex items-center justify-center"
                style={{ background: 'var(--tassir-navy)' }}
              >
                <Key size={32} color="white" />
              </div>
              <h3 style={{ color: 'var(--tassir-navy)' }}>Two-Factor Authentication</h3>
              <p className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  className="w-12 h-12 text-center text-lg font-bold rounded-lg tassir-glass"
                  style={{ color: 'var(--tassir-text-primary)' }}
                />
              ))}
            </div>

            <button 
              className="w-full px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              Verify Code
            </button>

            <div className="text-center">
              <button className="text-sm hover:underline" style={{ color: 'var(--tassir-navy)' }}>
                Didn't receive a code? Resend
              </button>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Password Strength" description="Real-time password security indicators" icon={Shield}>
        <div className="tassir-card p-8 max-w-md mx-auto space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
              Create Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter a secure password"
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>

          {password && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Password Strength
                </span>
                <span 
                  className="text-sm font-medium"
                  style={{
                    color: strength.strength < 50 ? 'var(--tassir-error)' :
                          strength.strength < 75 ? 'var(--tassir-warning)' :
                          'var(--tassir-success)'
                  }}
                >
                  {strength.label}
                </span>
              </div>
              <div className="h-2 rounded-full" style={{ background: 'var(--tassir-section)' }}>
                <div 
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${strength.strength}%`,
                    background: strength.strength < 50 ? 'var(--tassir-error)' :
                              strength.strength < 75 ? 'var(--tassir-warning)' :
                              'var(--tassir-success)'
                  }}
                />
              </div>
            </div>
          )}

          <div className="space-y-2 pt-4">
            <p className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
              Password Requirements:
            </p>
            {[
              { label: 'At least 8 characters', met: password.length >= 8 },
              { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
              { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
              { label: 'Contains number', met: /[0-9]/.test(password) },
              { label: 'Contains special character', met: /[!@#$%^&*]/.test(password) },
            ].map((req) => (
              <div key={req.label} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
                  style={{
                    background: req.met ? 'var(--tassir-success)' : 'var(--tassir-section)',
                    color: req.met ? 'white' : 'var(--tassir-text-muted)'
                  }}
                >
                  {req.met ? '✓' : ''}
                </div>
                <span 
                  className="text-sm"
                  style={{
                    color: req.met ? 'var(--tassir-success)' : 'var(--tassir-text-secondary)'
                  }}
                >
                  {req.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Security Badges" description="Trust and verification indicators" icon={Shield}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Shield, label: 'SSL Encrypted', color: 'var(--tassir-success)' },
            { icon: Lock, label: 'Secure Access', color: 'var(--tassir-navy)' },
            { icon: Key, label: '2FA Protected', color: 'var(--tassir-orange)' },
          ].map((badge) => (
            <div key={badge.label} className="tassir-card p-6 text-center space-y-3">
              <badge.icon size={32} className="mx-auto" style={{ color: badge.color }} />
              <p className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
                {badge.label}
              </p>
            </div>
          ))}
        </div>
      </ComponentShowcase>
    </div>
  );
}
