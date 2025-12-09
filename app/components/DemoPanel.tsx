'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { drugSuggestions, agents, AgentStatus } from '@/app/lib/mockData';
import AgentCards from './AgentCards';
import { fadeInUp } from '@/app/lib/animations';

export default function DemoPanel() {
  const [selectedDrug, setSelectedDrug] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [agentStates, setAgentStates] = useState<AgentStatus[]>(agents);
  const [showResults, setShowResults] = useState(false);

  const runPipeline = async () => {
    if (!selectedDrug) return;

    setIsRunning(true);
    setShowResults(false);

    // Reset all agents
    setAgentStates(agents.map(a => ({ ...a, status: 'idle' as const, progress: 0 })));

    // Run agents sequentially
    for (let i = 0; i < agents.length; i++) {
      // Set current agent to running
      setAgentStates(prev => prev.map((a, idx) => 
        idx === i ? { ...a, status: 'running' as const, progress: 0 } : a
      ));

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setAgentStates(prev => prev.map((a, idx) => 
          idx === i ? { ...a, progress } : a
        ));
      }

      // Mark as completed
      setAgentStates(prev => prev.map((a, idx) => 
        idx === i ? { ...a, status: 'completed' as const, progress: 100 } : a
      ));

      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setIsRunning(false);
    setShowResults(true);
  };

  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-[#111214] to-[#0A0A0A]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            Interactive Demo
          </h2>
          <p className="text-xl text-[#A1A1AA]">
            See the multi-agent pipeline in action
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div variants={fadeInUp} className="mb-12">
          <div className="bg-[#111214] border border-[#1E1E1E] rounded-lg p-6">
            <label className="block text-[#F5F5F5] font-semibold mb-3">
              Enter Drug Name
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={selectedDrug}
                onChange={(e) => setSelectedDrug(e.target.value)}
                placeholder="e.g., Metformin"
                className="flex-1 px-4 py-3 bg-[#0A0A0A] border border-[#1E1E1E] rounded-lg text-[#F5F5F5] placeholder-[#A1A1AA] focus:border-[#3B82F6] focus:outline-none transition-colors"
              />
              <button
                onClick={runPipeline}
                disabled={!selectedDrug || isRunning}
                className="px-8 py-3 bg-[#3B82F6] hover:bg-[#1D4ED8] text-[#F5F5F5] font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-[#3B82F6]/20"
              >
                {isRunning ? 'Running...' : 'Run Analysis'}
              </button>
            </div>

            <div className="mt-4">
              <p className="text-[#A1A1AA] text-sm mb-2">Quick suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {drugSuggestions.map((drug) => (
                  <button
                    key={drug}
                    onClick={() => setSelectedDrug(drug)}
                    className="px-3 py-1.5 bg-[#0A0A0A] border border-[#1E1E1E] text-[#A1A1AA] rounded-full text-sm hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
                  >
                    {drug}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Agent Mission Control */}
        <motion.div variants={fadeInUp}>
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-[#F5F5F5]">
              Agent Mission Control
            </h3>
            {isRunning && (
              <div className="flex items-center gap-2 text-[#3B82F6]">
                <motion.div
                  className="w-2 h-2 rounded-full bg-[#3B82F6]"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-sm font-medium">Pipeline Active</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentStates.map((agent) => (
              <AgentCards key={agent.id} agent={agent} />
            ))}
          </div>
        </motion.div>

        {/* Results Indicator */}
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-gradient-to-r from-[#3B82F6]/20 to-[#1D4ED8]/10 border border-[#3B82F6] rounded-lg"
          >
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="text-[#F5F5F5] font-semibold">Analysis Complete</h4>
                <p className="text-[#A1A1AA] text-sm">
                  Scroll down to view foresight predictions, memory maps, and repurposing candidates
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
