// import React, { useState } from 'react';
// import { FolderGit2, ExternalLink, Smartphone, Globe } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { projectsData } from '../../data/PortfolioData';
// import { FaGithub } from 'react-icons/fa';
// import ScrollReveal from '../common/ScrollReval';

// export default function Projects() {
//   const [filter, setFilter] = useState('ALL');

//   const filteredProjects = filter === 'ALL' 
//     ? projectsData 
//     : projectsData.filter(project => project.type.toUpperCase() === filter);

//   return (
//     <section id="projects" className="scroll-mt-16 py-20 bg-bg-primary transition-colors duration-300">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section Header */}
//         <ScrollReveal>
//           <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
//             <div>
//               <div className="flex items-center gap-2 text-accent font-mono text-sm mb-2">
//                 <FolderGit2 className="w-4 h-4" />
//                 <span>// FEATURED WORK</span>
//               </div>
//               <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
//                 Projects & Case Studies
//               </h2>
//             </div>

//             {/* Type Filters with Active Pill Animation */}
//             <div className="flex flex-wrap gap-2 bg-bg-secondary p-1.5 rounded-xl border border-border-subtle relative">
//               {['ALL', 'MERN', 'FLUTTER', 'FRONT-END'].map((type) => (
//                 <button
//                   key={type}
//                   onClick={() => setFilter(type)}
//                   className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
//                     filter === type
//                       ? 'text-bg-primary'
//                       : 'text-text-muted hover:text-text-main'
//                   }`}
//                 >
//                   {filter === type && (
//                     <motion.div
//                       layoutId="activeProjectTab"
//                       className="absolute inset-0 bg-accent rounded-lg shadow-sm"
//                       transition={{ type: "spring", stiffness: 400, damping: 30 }}
//                     />
//                   )}
//                   <span className="relative z-10">
//                     {type === 'ALL' ? 'All Projects' : type === 'MERN' ? 'MERN Web' : type === 'FRONT-END'? 'Front End' : 'Flutter Mobile'}
//                   </span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </ScrollReveal>

//         {/* Animated Projects Grid */}
//         <motion.div 
//           layout
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           <AnimatePresence mode="popLayout">
//             {filteredProjects.map((project) => (
//               <motion.div
//                 layout
//                 key={project.id}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ duration: 0.35, ease: "easeInOut" }}
//                 className="group relative bg-bg-secondary border border-border-subtle rounded-2xl p-6 flex flex-col justify-between hover:border-accent/60 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-colors duration-300 h-full"
//               >
//                 <div>
//                   <div className="flex items-center justify-between mb-6">
//                     <div className="p-3 rounded-xl bg-bg-primary border border-border-subtle text-accent group-hover:scale-105 transition-transform duration-300">
//                       {project.type === 'Flutter' ? (
//                         <Smartphone className="w-6 h-6 text-cyan-500" />
//                       ) : (
//                         <Globe className="w-6 h-6 text-accent" />
//                       )}
//                     </div>

//                     <span className={`text-xs font-mono font-medium px-3 py-1 rounded-full border ${
//                       project.type === 'Flutter'
//                         ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-500'
//                         : 'bg-accent/10 border-accent/30 text-accent'
//                     }`}>
//                       {project.type}
//                     </span>
//                   </div>

//                   <h3 className="text-xl font-bold text-text-main group-hover:text-accent transition-colors duration-200 mb-3">
//                     {project.title}
//                   </h3>
                  
//                   <p className="text-text-muted text-sm leading-relaxed mb-6">
//                     {project.description}
//                   </p>
//                 </div>

//                 <div>
//                   <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-border-subtle/50">
//                     {project.tech.map((tech, i) => (
//                       <span
//                         key={i}
//                         className="font-mono text-xs px-2.5 py-1 rounded-md bg-bg-primary border border-border-subtle text-text-muted"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <a
//                       href={project.github}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-bg-primary border border-border-subtle text-text-main hover:border-accent hover:text-accent text-xs font-medium transition-all duration-200"
//                     >
//                       <FaGithub className="w-4 h-4" /> Code
//                     </a>
                    
//                     <a
//                       href={project.live}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-bg-primary hover:bg-accent-hover text-xs font-medium transition-all duration-200 shadow-sm"
//                     >
//                       <ExternalLink className="w-4 h-4" /> Demo
//                     </a>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

import React, { useState, useRef, useLayoutEffect } from 'react';
import { FolderGit2, ExternalLink, Smartphone, Globe, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/PortfolioData';
import { FaGithub } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const [filter, setFilter] = useState('ALL');
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  const filteredProjects = filter === 'ALL'
    ? projectsData
    : projectsData.filter(project => project.type.toUpperCase() === filter);

  const handleFilterChange = (type) => {
    if (type === filter) return;

    const st = triggerRef.current;

    // 1. Pehle exact unpinned top position nikal lein
    const targetY = st
      ? st.start
      : (sectionRef.current?.getBoundingClientRect().top || 0) + window.scrollY - 64;

    // 2. Pin aur spacer ko safely destroy karein taake height jump na ho
    if (st) {
      st.kill(true);
      triggerRef.current = null;
    }

    // 3. Track ko start par reset karein
    if (trackRef.current) {
      gsap.set(trackRef.current, { x: 0 });
    }

    // 4. Scroll ko foran #projects ke exact top par lock karein
    window.scrollTo({ top: targetY, behavior: 'instant' });

    // 5. Ab filter update karein
    setFilter(type);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!track || !container || !section) return;

      gsap.set(track, { x: 0 });

      const getScrollAmount = () => {
        return Math.max(0, track.scrollWidth - container.clientWidth);
      };

      const scrollAmount = getScrollAmount();

      if (scrollAmount > 0) {
        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            id: 'projects-pin',
            trigger: section,
            start: 'top 64px',
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        triggerRef.current = tween.scrollTrigger;
      } else {
        triggerRef.current = null;
      }
    }, sectionRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(timer);
      ctx.revert();
      triggerRef.current = null;
    };
  }, [filter, filteredProjects.length]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="scroll-mt-16 min-h-[calc(100vh-64px)] flex flex-col justify-center py-10 bg-bg-primary transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-accent font-mono text-sm mb-1.5">
              <FolderGit2 className="w-4 h-4" />
              <span>FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
              Projects & Case Studies
            </h2>
            <p className="text-text-muted text-xs font-mono mt-1.5 flex items-center gap-1.5">
              Scroll down to explore <ArrowRight className="w-3.5 h-3.5 text-accent" />
            </p>
          </div>

          {/* Type Filters with Active Pill Animation */}
          <div className="flex flex-wrap gap-2 bg-bg-secondary p-1.5 rounded-xl border border-border-subtle relative">
            {['ALL', 'MERN', 'FLUTTER', 'FRONT-END'].map((type) => (
              <button
                key={type}
                onClick={() => handleFilterChange(type)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                  filter === type
                    ? 'text-bg-primary'
                    : 'text-text-muted hover:text-text-main'
                }`}
              >
                {filter === type && (
                  <motion.div
                    layoutId="activeProjectTab"
                    className="absolute inset-0 bg-accent rounded-lg shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {type === 'ALL'
                    ? 'All Projects'
                    : type === 'MERN'
                    ? 'MERN Web'
                    : type === 'FRONT-END'
                    ? 'Front End'
                    : 'Flutter Mobile'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div ref={containerRef} className="overflow-hidden w-full py-2">
          <div
            ref={trackRef}
            className="flex gap-6 w-max will-change-transform pr-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group relative bg-bg-secondary border border-border-subtle rounded-2xl p-5 flex flex-col justify-between hover:border-accent/60 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-colors duration-300 w-[82vw] sm:w-[340px] lg:w-[360px] shrink-0"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl bg-bg-primary border border-border-subtle text-accent group-hover:scale-105 transition-transform duration-300">
                        {project.type === 'Flutter' ? (
                          <Smartphone className="w-5 h-5 text-cyan-500" />
                        ) : (
                          <Globe className="w-5 h-5 text-accent" />
                        )}
                      </div>

                      <span
                        className={`text-xs font-mono font-medium px-3 py-1 rounded-full border ${
                          project.type === 'Flutter'
                            ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-500'
                            : 'bg-accent/10 border-accent/30 text-accent'
                        }`}
                      >
                        {project.type}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-text-main group-hover:text-accent transition-colors duration-200 mb-2">
                      {project.title}
                    </h3>

                    <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-border-subtle/50">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-bg-primary border border-border-subtle text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-bg-primary border border-border-subtle text-text-main hover:border-accent hover:text-accent text-xs font-medium transition-all duration-200"
                      >
                        <FaGithub className="w-4 h-4" /> Code
                      </a>

                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-accent text-bg-primary hover:bg-accent-hover text-xs font-medium transition-all duration-200 shadow-sm"
                      >
                        <ExternalLink className="w-4 h-4" /> Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}