import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { TassirButton } from "../components/TassirButton";
import { GlassCard } from "../components/GlassCard";
import { GlassInput } from "../components/GlassInput";
import logoImage from "figma:asset/cc353088e524d0606e03e15674b95bdbc7d52e7b.png";
import { 
  Sparkles, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff,
  Shield,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const roles = [
    { 
      id: 'executive', 
      label: 'Executive Leadership', 
      description: 'Strategic oversight and organizational metrics',
      route: '/executive'
    },
    { 
      id: 'operations', 
      label: 'Operations Manager', 
      description: 'Workflow management and resource allocation',
      route: '/'
    },
    { 
      id: 'analyst', 
      label: 'Data Analyst', 
      description: 'Analytics, reporting, and insights',
      route: '/analytics'
    },
    { 
      id: 'admin', 
      label: 'System Administrator', 
      description: 'Configuration and user management',
      route: '/configuration'
    },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would authenticate the user
    const targetRoute = roles.find(r => r.id === selectedRole)?.route || '/';
    navigate(targetRoute);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--tassir-canvas)' }}>
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block">
            <div className="flex items-center gap-3 mb-8">
              <img 
                src={logoImage} 
                alt="Tassir Logo" 
                className="h-12 w-auto"
                style={{ objectFit: 'contain' }}
              />
            </div>

            <h2 
              className="text-4xl font-semibold mb-4 leading-tight"
              style={{ color: 'var(--tassir-navy)' }}
            >
              Enterprise Platform for
              <br />
              Institutional Control
            </h2>

            <p 
              className="text-lg mb-8"
              style={{ color: 'var(--tassir-text-secondary)' }}
            >
              Secure access to mission-critical workflows, analytics, and operational intelligence.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(16, 185, 129, 0.1)' }}
                >
                  <Shield className="w-5 h-5" style={{ color: 'var(--tassir-success)' }} />
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    Government-Grade Security
                  </div>
                  <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    Multi-factor authentication and encryption
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(66, 0, 166, 0.1)' }}
                >
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    AI-Powered Intelligence
                  </div>
                  <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    Intelligent insights for strategic decisions
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(15, 29, 74, 0.08)' }}
                >
                  <CheckCircle className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    Compliance Ready
                  </div>
                  <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    Full audit trails and regulatory reporting
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <GlassCard variant="large">
            <div className="p-2">
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <img 
                  src={logoImage} 
                  alt="Tassir Logo" 
                  className="h-10 w-auto"
                  style={{ objectFit: 'contain' }}
                />
              </div>

              <h3 className="mb-2" style={{ color: 'var(--tassir-navy)' }}>
                Sign in to your account
              </h3>
              <p className="text-sm mb-6" style={{ color: 'var(--tassir-text-secondary)' }}>
                Select your role and enter your credentials
              </p>

              {/* Role Selection */}
              <div className="mb-6">
                <label className="block mb-3" style={{ color: 'var(--tassir-text-secondary)' }}>
                  Select Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className="p-4 rounded-lg border-2 text-left transition-all"
                      style={{
                        borderColor: selectedRole === role.id 
                          ? 'var(--tassir-navy)' 
                          : 'var(--tassir-glass-border)',
                        background: selectedRole === role.id 
                          ? 'rgba(15, 29, 74, 0.04)' 
                          : 'white',
                      }}
                    >
                      <div 
                        className="text-sm font-medium mb-1"
                        style={{ 
                          color: selectedRole === role.id 
                            ? 'var(--tassir-navy)' 
                            : 'var(--tassir-text-secondary)'
                        }}
                      >
                        {role.label}
                      </div>
                      <div 
                        className="text-xs"
                        style={{ color: 'var(--tassir-text-muted)' }}
                      >
                        {role.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail 
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                      style={{ color: 'var(--tassir-text-muted)' }}
                    />
                    <GlassInput
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="admin@tassir.gov"
                      className="w-full pl-11 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                    Password
                  </label>
                  <div className="relative">
                    <Lock 
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                      style={{ color: 'var(--tassir-text-muted)' }}
                    />
                    <GlassInput
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full pl-11 pr-12 py-3 rounded-lg border focus:outline-none focus:ring-2"
                      style={{
                        borderColor: 'var(--tassir-glass-border)',
                        background: 'white',
                        color: 'var(--tassir-navy)',
                      }}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />
                      ) : (
                        <Eye className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.rememberMe}
                      onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                      className="w-4 h-4 rounded border-2"
                      style={{ borderColor: 'var(--tassir-glass-border)' }}
                    />
                    <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                      Remember me
                    </span>
                  </label>
                  <a 
                    href="#" 
                    className="text-sm"
                    style={{ color: 'var(--tassir-navy)' }}
                  >
                    Forgot password?
                  </a>
                </div>

                {!selectedRole && (
                  <div 
                    className="flex items-start gap-2 p-3 rounded-lg"
                    style={{ background: 'rgba(255, 131, 41, 0.08)', border: '1px solid rgba(255, 131, 41, 0.2)' }}
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--tassir-orange)' }} />
                    <p className="text-xs" style={{ color: 'var(--tassir-orange)' }}>
                      Please select your role before signing in
                    </p>
                  </div>
                )}

                <TassirButton 
                  variant="primary" 
                  className="w-full" 
                  size="lg"
                  disabled={!selectedRole}
                >
                  Sign In Securely
                </TassirButton>
              </form>

              <div className="mt-6 pt-6 border-t text-center" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                  Don't have an account?{' '}
                  <a href="#" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                    Request Access
                  </a>
                </p>
              </div>

              <div 
                className="mt-6 p-3 rounded-lg text-center"
                style={{ background: 'rgba(15, 29, 74, 0.04)' }}
              >
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Shield className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
                  <span className="text-xs font-medium" style={{ color: 'var(--tassir-navy)' }}>
                    Secure Connection
                  </span>
                </div>
                <p className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                  256-bit SSL encryption • Multi-factor authentication enabled
                </p>
              </div>

              <div className="mt-6 text-center">
                <Link to="/" className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                  ← Back to home
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}