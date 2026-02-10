import { Link } from 'react-router';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';

export function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--tassir-canvas)] flex items-center justify-center p-6">
      <GlassCard className="max-w-2xl w-full text-center">
        <div className="py-12">
          <div className="mb-6">
            <div 
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
              style={{ background: 'rgba(15, 29, 74, 0.08)' }}
            >
              <Search className="w-10 h-10" style={{ color: 'var(--tassir-navy)' }} />
            </div>
          </div>
          
          <h1 
            className="text-6xl font-bold mb-4"
            style={{ color: 'var(--tassir-navy)' }}
          >
            404
          </h1>
          
          <h2 
            className="text-2xl font-semibold mb-3"
            style={{ color: 'var(--tassir-navy)' }}
          >
            Page Not Found
          </h2>
          
          <p 
            className="text-base mb-8 max-w-md mx-auto"
            style={{ color: 'var(--tassir-text-secondary)' }}
          >
            The page you're looking for doesn't exist or has been moved. 
            Please check the URL or navigate back to the dashboard.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <Link to="/">
              <TassirButton variant="primary">
                <Home className="w-4 h-4 mr-2" />
                Go to Dashboard
              </TassirButton>
            </Link>
            
            <TassirButton variant="ghost" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </TassirButton>
          </div>
          
          <div className="mt-12 pt-8 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-muted)' }}>
              Quick Links
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <Link 
                to="/analytics" 
                className="hover:underline transition-colors"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Analytics
              </Link>
              <Link 
                to="/workflows" 
                className="hover:underline transition-colors"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Workflows
              </Link>
              <Link 
                to="/reports" 
                className="hover:underline transition-colors"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Reports
              </Link>
              <Link 
                to="/all-components" 
                className="hover:underline transition-colors"
                style={{ color: 'var(--tassir-navy)' }}
              >
                Components
              </Link>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}