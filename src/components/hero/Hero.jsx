import React from 'react';
import { ArrowRight, Terminal, Smartphone, Database, Code2, FileText, MessageCircle } from 'lucide-react';
import { personalInfo } from '../../data/PortfolioData';
import ResumeFile from '../../assets/kabeercv.pdf'

export default function Hero() {
  const whatsappUrl = `https://wa.me/${personalInfo.whatsapp}?text=Hi%20there,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`;

  return (
    <section id="about" className="scroll-mt-16 relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              {personalInfo.status}
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-main tracking-tight leading-tight">
                Building <span className="text-transparent bg-clip-text bg-linear-to-r from-accent to-emerald-400">Full-Stack</span> Web Systems & Cross-Platform <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-500">Mobile Apps</span>.
              </h1>
              <p className="text-lg text-text-muted leading-relaxed max-w-xl">
                {personalInfo.bio}
              </p>
            </div>

            {/* Action Buttons: WhatsApp + Resume + Projects */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
              >
                <MessageCircle className="w-4 h-4" />Chat On WhatsApp
              </a>

              <a 
                href={ResumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bg-secondary border border-border-subtle text-text-main hover:border-accent hover:text-accent font-medium text-sm transition-all duration-300"
              >
                <FileText className="w-4 h-4 text-accent" /> Download CV
              </a>

              <a 
                href="#projects" 
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-text-muted hover:text-text-main font-medium text-sm transition-colors"
              >
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            
            {/* Quick Stack Indicators */}
            <div className="flex items-center gap-6 pt-6 border-t border-border-subtle text-sm text-text-muted font-mono">
              <div className="flex items-center gap-2"><Database className="w-4 h-4 text-accent" /> MERN</div>
              <div className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-cyan-500" /> Flutter</div>
              <div className="flex items-center gap-2"><Code2 className="w-4 h-4 text-amber-500" /> REST APIs</div>
            </div>
          </div>

          {/* Right Column: Dual Device Wireframe */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none mt-10 lg:mt-0">
            <div className="relative bg-bg-secondary border border-border-subtle rounded-xl shadow-2xl overflow-hidden transform transition-transform hover:scale-[1.02] duration-500">
              <div className="bg-bg-primary border-b border-border-subtle px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="mx-auto bg-bg-secondary border border-border-subtle rounded-md px-12 sm:px-24 py-1 text-xs text-text-muted font-mono flex items-center gap-2">
                   <Terminal className="w-3 h-3"/> api.portfolio.dev
                </div>
              </div>
              <div className="p-6 font-mono text-sm sm:text-base overflow-hidden h-[280px] bg-[#0a0a0a] text-gray-300 shadow-inner">
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none flex flex-col items-end border-r border-gray-800 pr-4">
                    1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10
                  </span>
                  <code>
                    <span className="text-purple-400">const</span> stack <span className="text-cyan-400">=</span> {'{'} <br/>
                    &nbsp;&nbsp;frontend: <span className="text-green-400">'React.js'</span>,<br/>
                    &nbsp;&nbsp;backend: <span className="text-green-400">'Node.js & Express'</span>,<br/>
                    &nbsp;&nbsp;database: <span className="text-green-400">'MongoDB'</span>,<br/>
                    &nbsp;&nbsp;mobile: <span className="text-green-400">'Flutter'</span><br/>
                    {'}'};<br/><br/>
                    <span className="text-purple-400">export default</span> <span className="text-blue-400">function</span> buildApp() {'{'} <br/>
                    &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-yellow-300">deploy</span>(stack);<br/>
                    {'}'}
                  </code>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-12 -right-2 md:-right-8 w-44 sm:w-52 bg-bg-primary border-4 border-bg-secondary rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden z-10 transform transition-transform hover:-translate-y-2 duration-500">
              <div className="absolute top-0 inset-x-0 h-6 bg-bg-secondary rounded-b-xl w-1/2 mx-auto z-20"></div>
              <div className="h-[320px] bg-bg-secondary pt-8 px-4 flex flex-col relative">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-accent" />
                  </div>
                  <div className="w-10 h-1.5 bg-border-subtle rounded-full"></div>
                </div>
                <div className="space-y-3 flex-1">
                  <div className="h-20 bg-bg-primary rounded-xl border border-border-subtle p-3 flex flex-col justify-between shadow-sm">
                    <div className="w-16 h-2 bg-border-subtle rounded"></div>
                    <div className="w-24 h-4 bg-accent/30 rounded"></div>
                  </div>
                  <div className="h-20 bg-bg-primary rounded-xl border border-border-subtle p-3 flex flex-col justify-between shadow-sm">
                    <div className="w-20 h-2 bg-border-subtle rounded"></div>
                    <div className="w-16 h-4 bg-cyan-500/30 rounded"></div>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-accent/40 cursor-pointer hover:bg-accent-hover transition-colors">
                  <span className="text-bg-primary text-xl font-bold">+</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}