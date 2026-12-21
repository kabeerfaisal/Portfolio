import React from 'react';
import { motion } from 'framer-motion';

export default function ScrollReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98], // smooth cubic-bezier curve
        delay: delay / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}