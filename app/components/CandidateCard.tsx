'use client';

import { motion } from 'framer-motion';
import { topCandidate } from '@/app/lib/mockData';
import { fadeInUp } from '@/app/lib/animations';

export default function CandidateCard() {
  const scores = [
    { name: 'Semantic', value: topCandidate.semanticScore, color: '#3B82F6' },
    { name: 'Evidence', value: topCandidate.evidenceScore, color: '#3B82F6' },
    { name: 'Patent Freedom', value: topCandidate.patentScore, color: '#3B82F6' },
    { name: 'Clinical Alignment', value: topCandidate.clinicalScore, color: '#3B82F6' },
  ];

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-[#111214] border border-[#1E1E1E] rounded-lg p-6"
    >
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-[#F5F5F5]">
            Top Repurposing Candidate
          </h3>
          <span className="px-3 py-1 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-sm font-semibold">
            {topCandidate.confidence} Confidence
          </span>
        </div>
        
        <div className="p-4 bg-gradient-to-r from-[#3B82F6]/10 to-[#1D4ED8]/5 border border-[#3B82F6]/30 rounded-lg mb-6">
          <div className="flex items-center gap-3 mb-2">
            <svg className="w-6 h-6 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h4 className="text-xl font-bold text-[#F5F5F5]">{topCandidate.drug}</h4>
          </div>
          <p className="text-[#A1A1AA]">
            <span className="text-[#3B82F6] font-semibold">Target:</span> {topCandidate.targetDisease}
          </p>
        </div>

        {/* Overall Score */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-semibold text-[#F5F5F5]">Overall Score</span>
            <span className="text-2xl font-bold text-[#3B82F6]">
              {(topCandidate.overallScore * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-[#1E1E1E] rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8]"
              initial={{ width: 0 }}
              whileInView={{ width: `${topCandidate.overallScore * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>
        </div>

        {/* Individual Scores */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-[#F5F5F5] mb-3">Component Scores</h4>
          {scores.map((score, index) => (
            <div key={score.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-[#A1A1AA]">{score.name}</span>
                <span className="text-sm font-semibold text-[#F5F5F5]">
                  {(score.value * 100).toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-[#1E1E1E] rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full"
                  style={{ backgroundColor: score.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${score.value * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button className="w-full mt-6 px-6 py-3 bg-[#3B82F6] hover:bg-[#1D4ED8] text-[#F5F5F5] font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF Report
        </button>
      </div>
    </motion.div>
  );
}
