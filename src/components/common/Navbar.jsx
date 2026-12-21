import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Terminal, FileText } from 'lucide-react';
import { personalInfo } from '../../data/PortfolioData';
import ResumeFile from '../../assets/kabeercv.pdf'

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg-secondary/80 backdrop-blur-md border-b border-border-subtle transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-text-main font-semibold tracking-wide hover:text-accent transition-colors">
            <Terminal className="w-5 h-5 text-accent" />
            <span className="font-mono text-sm sm:text-base">A.Kabeer's Portfolio</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-text-muted hover:text-accent font-medium text-sm transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* Resume Button */}
            <a
              href={ResumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-bg-primary text-xs font-mono font-medium transition-all duration-200"
            >
              <FileText className="w-3.5 h-3.5" /> Resume
            </a>

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg bg-bg-primary border border-border-subtle text-text-main hover:text-accent hover:border-accent transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-text-main " /> : <Moon className="w-4 h-4 text-text-main" />}
            </button>
          </div>

          {/* Mobile Navigation Toggles */}
          <div className="flex items-center md:hidden gap-2">
            <a
              href={ResumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-bg-primary hover:bg-accent-hover text-xs font-medium transition-colors"
            >
              <FileText className="w-3.5 h-3.5" /> CV
            </a>

            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg bg-bg-primary border border-border-subtle text-text-main hover:text-accent transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-text-muted hover:text-text-main cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden border-b border-border-subtle bg-bg-secondary transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? 'max-h-64 opacity-100 py-3'
            : 'max-h-0 opacity-0 py-0 border-b-0'
        }`}
      >
        <div className="px-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-text-muted hover:text-accent hover:bg-bg-primary font-medium text-base transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}