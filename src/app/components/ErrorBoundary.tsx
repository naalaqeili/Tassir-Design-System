import { useRouteError, Link } from 'react-router';
import { AlertTriangle, Home, RefreshCcw } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { TassirButton } from './TassirButton';

export function ErrorBoundary() {
  const error = useRouteError() as Error;

  return (
    <div className="min-h-screen bg-[var(--tassir-canvas)] flex items-center justify-center p-6">
      <GlassCard className="max-w-2xl w-full text-center">
        <div className="py-12">
          <div className="mb-6">
            <div 
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
              style={{ background: 'rgba(255, 131, 41, 0.1)' }}
            >
              <AlertTriangle className="w-10 h-10" style={{ color: 'var(--tassir-accent)' }} />
            </div>
          </div>
          
          <h1 
            className="text-3xl font-bold mb-3"
            style={{ color: 'var(--tassir-navy)' }}
          >
            Something Went Wrong
          </h1>
          
          <p 
            className="text-base mb-6 max-w-md mx-auto"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            We encountered an unexpected error. Our team has been notified and is working on a fix.
          </p>
          
          {error && (
            <div 
              className="mb-8 p-4 rounded-lg text-left max-w-lg mx-auto"
              style={{ 
                background: 'rgba(15, 29, 74, 0.05)',
                borderLeft: '4px solid var(--tassir-accent)'
              }}
            >
              <p className="text-sm font-mono" style={{ color: 'var(--tassir-text-muted)' }}>
                {error.message || 'An unknown error occurred'}
              </p>
            </div>
          )}
          
          <div className="flex items-center justify-center gap-4">
            <Link to="/">
              <TassirButton variant="primary">
                <Home className="w-4 h-4 mr-2" />
                Go to Dashboard
              </TassirButton>
            </Link>
            
            <TassirButton variant="ghost" onClick={() => window.location.reload()}>
              <RefreshCcw className="w-4 h-4 mr-2" />
              Reload Page
            </TassirButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}