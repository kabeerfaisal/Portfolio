import React, { useState } from 'react';
import { Mail, Send, Check, Copy, MessageSquare, AlertCircle, Loader2 } from 'lucide-react';
import { personalInfo } from '../../data/PortfolioData';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ScrollReveal from '../common/ScrollReval';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [copied, setCopied] = useState(false);

  // Copy email helper
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'bbccf3e2-9329-4412-adb6-2c755694e9f6',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 bg-bg-primary transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
        <div className="mb-14 text-center md:text-left">
          <div className="inline-flex items-center gap-2 text-accent font-mono text-sm mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
            Let's Build Something Together
          </h2>
          <p className="text-text-muted text-sm sm:text-base mt-2 max-w-xl">
            Whether you have an inquiry for a MERN web build, a Flutter mobile app, or a project collaboration—my inbox is open.
          </p>
        </div>
        </ScrollReveal>
        <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Copy Card */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6">
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider block mb-2">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-bg-primary border border-border-subtle">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-mono text-text-main truncate">
                    {personalInfo.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg hover:bg-bg-secondary text-text-muted hover:text-accent transition-colors cursor-pointer shrink-0"
                  title="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 space-y-4">
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider block">
                Connect Online
              </span>
              
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary border border-border-subtle hover:border-accent hover:text-accent transition-all text-sm font-medium text-text-main"
                >
                  <FaGithub className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary border border-border-subtle hover:border-cyan-500 hover:text-cyan-500 transition-all text-sm font-medium text-text-main"
                >
                  <FaLinkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>

            {/* Status Banner */}
            <div className="p-6 rounded-2xl bg-accent/10 border border-accent/20">
              <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Currently Available
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Open for full-stack web contracts, MERN backend design, and cross-platform Flutter application development.
              </p>
            </div>

          </div>

          {/* Right Column: Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border-subtle text-text-main text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border-subtle text-text-main text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or role..."
                  className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border-subtle text-text-main text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3.5 px-6 rounded-xl bg-accent text-bg-primary hover:bg-accent-hover font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-accent/20 disabled:opacity-50"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>

              {/* Status Feedback Alerts */}
              {status === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" /> Message delivered successfully! I will reply shortly.
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" /> Failed to send. Please ensure your Web3Forms key is set or email me directly.
                </div>
              )}
            </form>
          </div>

        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}