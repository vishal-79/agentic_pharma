'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';
import { agents } from '@/app/lib/mockData';

export default function Agents() {
  return (
    <section id="architecture" className="py-24 bg-[#0A0A0A]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            Multi-Agent Architecture
          </h2>
          <p className="text-xl text-[#A1A1AA] max-w-3xl mx-auto">
            Nine specialized AI agents orchestrate the entire drug repurposing pipeline
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              variants={fadeInUp}
              className="group relative p-6 bg-[#111214] border border-[#1E1E1E] rounded-lg hover:border-[#3B82F6] transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F5F5]">
                    {agent.name}
                  </h3>
                </div>
              </div>
              
              <p className="text-[#A1A1AA] text-sm mb-4">
                {agent.description}
              </p>

              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#A1A1AA]" />
                <span className="text-xs text-[#A1A1AA]">Idle</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeInUp}
          className="mt-12 p-6 bg-gradient-to-r from-[#111214] to-[#0A0A0A] border border-[#3B82F6]/30 rounded-lg"
        >
          <div className="flex items-center gap-3 mb-4">
            <svg className="w-6 h-6 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="text-xl font-bold text-[#F5F5F5]">Pipeline Flow</h3>
          </div>
          <p className="text-[#A1A1AA]">
            The Master Agent orchestrates the pipeline, coordinating specialized agents to analyze
            side effects, extract NLP insights, compute disease similarities, gather evidence,
            check patent freedom, run foresight simulations, diffuse evidence through morphogenic
            networks, and generate comprehensive scoring reports.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
