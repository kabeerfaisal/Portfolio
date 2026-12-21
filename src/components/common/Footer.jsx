import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-secondary border-t border-border-subtle py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Brand / Copyright */}
        <div className="flex items-center gap-2 text-text-muted text-xs font-mono">
          <Terminal className="w-4 h-4 text-accent" />
          <span>© {new Date().getFullYear()} • Engineered with React, Vite & Tailwind CSS</span>
        </div>

        {/* Right: Back to top button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-primary border border-border-subtle text-text-muted hover:text-accent hover:border-accent text-xs font-mono transition-all cursor-pointer"
        >
          Back to top <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}