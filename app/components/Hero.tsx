'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToArchitecture = () => {
    const element = document.getElementById('architecture');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`
        }}
      />
      
      {/* Particle effect */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#3B82F6] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-block px-4 py-2 bg-[#111214] border border-[#1E1E1E] rounded-full text-[#3B82F6] text-sm font-medium">
            Biomedical AI Platform
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="text-[#F5F5F5]">Morphogenic Drug</span>
          <br />
          <span className="text-[#3B82F6]">Repurposing Engine</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-lg sm:text-xl text-[#A1A1AA] mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          A biomedical foresight system that anticipates failure, stabilizes reasoning,
          and discovers robust drug repurposing opportunities.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToDemo}
            className="px-8 py-4 bg-[#3B82F6] hover:bg-[#1D4ED8] text-[#F5F5F5] font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/40"
          >
            Run Live Demo
          </button>
          <button
            onClick={scrollToArchitecture}
            className="px-8 py-4 bg-[#111214] hover:bg-[#1E1E1E] text-[#F5F5F5] font-semibold rounded-lg border border-[#1E1E1E] transition-all duration-300"
          >
            View Architecture
          </button>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-[#3B82F6] mb-2">9</div>
            <div className="text-[#A1A1AA] text-sm">Specialized Agents</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#3B82F6] mb-2">98%</div>
            <div className="text-[#A1A1AA] text-sm">Evidence Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#3B82F6] mb-2">&lt;5min</div>
            <div className="text-[#A1A1AA] text-sm">Analysis Time</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[#3B82F6] rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-[#3B82F6] rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
