'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';

export default function Solution() {
  const features = [
    {
      title: 'Multi-Agent Orchestration',
      description: 'Nine specialized AI agents work in parallel to analyze different aspects of drug repurposing',
      icon: '🤖'
    },
    {
      title: 'PROMETHEON Foresight',
      description: 'Simulates multiple future scenarios to anticipate failure before it happens',
      icon: '🔮'
    },
    {
      title: 'Mnemonic Memory',
      description: 'Maintains fear/trust maps to learn from past failures and successes',
      icon: '🧠'
    },
    {
      title: 'Morphogenic Diffusion',
      description: 'Evidence propagates through biological networks like stress through tissue',
      icon: '🌊'
    },
    {
      title: 'Evidence-Backed Scoring',
      description: 'Every prediction is traceable to clinical trials, papers, and patents',
      icon: '📊'
    },
    {
      title: 'Scientific PDF Reports',
      description: 'One-click generation of publication-ready reports with full citations',
      icon: '📄'
    }
  ];

  return (
    <section id="solution" className="py-24 bg-gradient-to-b from-[#0A0A0A] to-[#111214]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-full text-[#3B82F6] text-sm font-medium mb-6">
            Our Innovation
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            The Solution
          </h2>
          <p className="text-xl text-[#A1A1AA] max-w-3xl mx-auto">
            A next-generation biomedical AI that combines{' '}
            <span className="text-[#3B82F6] font-semibold">foresight, memory, and evidence</span>{' '}
            to discover robust drug repurposing opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group p-6 bg-[#111214] border border-[#1E1E1E] rounded-lg hover:border-[#3B82F6] transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#F5F5F5] mb-2">
                {feature.title}
              </h3>
              <p className="text-[#A1A1AA]">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeInUp}
          className="relative p-8 bg-gradient-to-r from-[#1D4ED8]/20 to-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-[#F5F5F5] mb-4">
              What We Built
            </h3>
            <p className="text-[#A1A1AA] text-lg mb-6">
              The <span className="text-[#3B82F6] font-semibold">Morphogenic Drug Repurposing Engine</span> is
              a production-grade biomedical foresight system that doesn&apos;t just analyze data—it
              anticipates failure, learns from uncertainty, and provides transparent, evidence-backed
              recommendations for drug repurposing.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-sm font-medium">
                Multi-Agent AI
              </span>
              <span className="px-4 py-2 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-sm font-medium">
                Foresight Simulation
              </span>
              <span className="px-4 py-2 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-sm font-medium">
                Evidence Traceability
              </span>
              <span className="px-4 py-2 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-sm font-medium">
                Patent Analysis
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
