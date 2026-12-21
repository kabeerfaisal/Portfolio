import React, { useState } from 'react';
import { Database, Layout, Smartphone, Wrench, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/PortfolioData';
import ScrollReveal from '../common/ScrollReval';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Stack' },
    { id: 'mern', label: 'MERN Full-Stack' },
    { id: 'mobile', label: 'Flutter Mobile' },
    { id: 'tools', label: 'Tools & Workflow' },
  ];

  const skillGroups = [
    {
      id: 'mern-group',
      title: "Full-Stack Web (MERN)",
      description: "Frontend state & backend architecture",
      icon: <Database className="w-5 h-5 text-accent" />,
      category: "mern",
      skills: skillsData.mern
    },
    {
      id: 'mobile-group',
      title: "Mobile App Development",
      description: "Cross-platform mobile applications",
      icon: <Smartphone className="w-5 h-5 text-cyan-500" />,
      category: "mobile",
      skills: skillsData.mobile
    },
    {
      id: 'tools-group',
      title: "Developer Tools & Testing",
      description: "Build, API testing & version control",
      icon: <Wrench className="w-5 h-5 text-amber-500" />,
      category: "tools",
      skills: skillsData.tools
    }
  ];

  const filteredGroups = activeTab === 'all' 
    ? skillGroups 
    : skillGroups.filter(group => group.category === activeTab);

  return (
    <section id="skills" className="scroll-mt-16 py-20 bg-bg-secondary/50 border-y border-border-subtle transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-accent font-mono text-sm mb-2">
                <Layout className="w-4 h-4" />
                <span>TECHNICAL CAPABILITIES</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
                Skills & Tech Stack
              </h2>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 bg-bg-primary p-1.5 rounded-xl border border-border-subtle relative">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                    activeTab === tab.id
                      ? 'text-bg-primary'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute inset-0 bg-accent rounded-lg shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Animated Grid Container */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="bg-bg-secondary border border-border-subtle rounded-xl p-6 hover:border-accent/50 transition-colors duration-300 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-bg-primary border border-border-subtle group-hover:scale-110 transition-transform duration-300">
                      {group.icon}
                    </div>
                    <span className="text-xs font-mono text-text-muted uppercase tracking-widest px-2.5 py-1 rounded bg-bg-primary border border-border-subtle">
                      {group.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-text-main mb-1">
                    {group.title}
                  </h3>
                  <p className="text-xs text-text-muted mb-6">
                    {group.description}
                  </p>

                  <ul className="space-y-2.5">
                    {group.skills.map((skill, skillIdx) => (
                      <li key={skillIdx} className="flex items-center gap-2.5 text-sm text-text-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        <span className="font-mono text-xs sm:text-sm text-text-main">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}