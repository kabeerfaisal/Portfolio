import React from 'react';
import { GraduationCap, BookOpen, Calendar, Award } from 'lucide-react';
import { educationData } from '../../data/PortfolioData';
import ScrollReveal from '../common/ScrollReval';

export default function Experience() {
  return (
    <section id="education" className="scroll-mt-16 py-20 bg-bg-secondary/50 border-y border-border-subtle transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
        <div className="mb-14">
          <div className="flex items-center gap-2 text-accent font-mono text-sm mb-2">
            <Award className="w-4 h-4" />
            <span>ACADEMIC & FOUNDATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
            Education & Learning Path
          </h2>
        </div>
        </ScrollReveal>

        {/* Timeline Container */}
        <ScrollReveal>
        <div className="relative border-l border-border-subtle ml-3 md:ml-4 space-y-10">
          {educationData.map((item) => (
            <div key={item.id} className="relative pl-8 md:pl-12 group">
              
              {/* Timeline Icon Node */}
              <div className="absolute -left-4.25 top-1 flex items-center justify-center w-8 h-8 rounded-full bg-bg-primary border border-border-subtle group-hover:border-accent group-hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all duration-300">
                {item.type === 'degree' ? (
                  <GraduationCap className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                )}
              </div>

              {/* Card Body */}
              <div className="bg-bg-primary border border-border-subtle rounded-xl p-6 group-hover:border-accent/40 transition-colors duration-300">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-text-main">
                      {item.title}
                    </h3>
                    <div className="text-accent font-medium text-sm">
                      {item.institution}
                    </div>
                  </div>
                  
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-bg-secondary border border-border-subtle text-text-muted text-xs font-mono w-fit">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </div>
                </div>

                <ul className="space-y-2 ">
                  {item.details.map((bullet, idx) => (
                    <li key={idx} className="text-text-muted text-sm leading-relaxed flex items-start gap-2">
                      <span>{bullet}</span>  
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}