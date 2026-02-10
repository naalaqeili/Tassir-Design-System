import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check localStorage and system preference
    const stored = localStorage.getItem('tassir-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = stored === 'dark' || (!stored && prefersDark);
    
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('tassir-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('tassir-theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="glass-panel p-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center justify-center"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-[var(--tassir-orange)]" />
      ) : (
        <Moon className="w-5 h-5 text-[var(--tassir-navy)]" />
      )}
    </button>
  );
}
