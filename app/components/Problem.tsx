'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';

export default function Problem() {
  const problems = [
    {
      title: 'Reactive & Slow',
      description: 'Drug repurposing relies on serendipity and takes years to validate',
      icon: '⏱️'
    },
    {
      title: 'Billions Lost',
      description: 'Failed clinical trials cost the industry over $14B annually',
      icon: '💸',
      highlight: true
    },
    {
      title: 'Noisy Data',
      description: 'Biomedical data is incomplete, contradictory, and fragmented',
      icon: '⚠️'
    },
    {
      title: 'Black-Box AI',
      description: 'Existing tools lack transparency and break under edge cases',
      icon: '🔒',
      highlight: true
    }
  ];

  return (
    <section id="problem" className="py-24 bg-[#0A0A0A]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            The Problem
          </h2>
          <p className="text-xl text-[#A1A1AA] max-w-3xl mx-auto">
            Drug repurposing is broken. The current approach is{' '}
            <span className="text-[#EF4444] font-semibold">fragile, expensive, and inefficient</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className={`p-6 rounded-lg border ${
                problem.highlight
                  ? 'bg-[#111214] border-[#EF4444]/30'
                  : 'bg-[#111214] border-[#1E1E1E]'
              } hover:border-[#3B82F6]/50 transition-all duration-300`}
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className={`text-xl font-bold mb-2 ${
                problem.highlight ? 'text-[#EF4444]' : 'text-[#F5F5F5]'
              }`}>
                {problem.title}
              </h3>
              <p className="text-[#A1A1AA]">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeInUp}
          className="mt-12 p-8 bg-gradient-to-r from-[#111214] to-[#0A0A0A] border border-[#1E1E1E] rounded-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-3xl">💡</div>
            <div>
              <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
                We Need a Smarter Approach
              </h3>
              <p className="text-[#A1A1AA] text-lg">
                A system that doesn&apos;t just predict outcomes, but <span className="text-[#3B82F6] font-semibold">anticipates failure</span>,
                learns from uncertainty, and provides <span className="text-[#3B82F6] font-semibold">transparent, evidence-backed reasoning</span>.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
