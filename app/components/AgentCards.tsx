'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { AgentStatus } from '@/app/lib/mockData';

interface AgentCardProps {
  agent: AgentStatus;
}

export default function AgentCards({ agent }: AgentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'text-[#3B82F6]';
      case 'completed':
        return 'text-[#F5F5F5]';
      default:
        return 'text-[#A1A1AA]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return (
          <motion.div
            className="w-3 h-3 rounded-full bg-[#3B82F6]"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        );
      case 'completed':
        return (
          <svg className="w-5 h-5 text-[#F5F5F5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      default:
        return <div className="w-3 h-3 rounded-full bg-[#A1A1AA]" />;
    }
  };

  return (
    <motion.div
      className={`p-4 bg-[#111214] border rounded-lg transition-all duration-300 ${
        agent.status === 'running'
          ? 'border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20'
          : agent.status === 'completed'
          ? 'border-[#1E1E1E]'
          : 'border-[#1E1E1E]'
      }`}
      layout
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className={`font-semibold ${getStatusColor(agent.status)}`}>
          {agent.name}
        </h4>
        <div className="flex items-center gap-2">
          {getStatusIcon(agent.status)}
        </div>
      </div>

      <p className="text-xs text-[#A1A1AA] mb-3">{agent.description}</p>

      <AnimatePresence>
        {agent.status === 'running' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-2"
          >
            <div className="w-full bg-[#1E1E1E] rounded-full h-1.5 overflow-hidden">
              <motion.div
                className="h-full bg-[#3B82F6]"
                initial={{ width: 0 }}
                animate={{ width: `${agent.progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-xs text-[#3B82F6] mt-1">{agent.progress}%</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-1 text-xs">
        <span className={getStatusColor(agent.status)}>
          {agent.status === 'idle' && 'Idle'}
          {agent.status === 'running' && 'Running...'}
          {agent.status === 'completed' && 'Completed'}
        </span>
      </div>
    </motion.div>
  );
}
