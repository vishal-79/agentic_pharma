'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/app/lib/animations';
import Image from 'next/image';

export default function ReportSection() {
  return (
    <section className="py-24 bg-[#0A0A0A]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            Scientific PDF Reports
          </h2>
          <p className="text-xl text-[#A1A1AA]">
            Publication-ready reports with full citations and evidence traceability
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="max-w-4xl mx-auto bg-[#111214] border border-[#1E1E1E] rounded-lg p-8"
        >
          <div className="flex items-start gap-6 mb-6">
            <div className="flex-shrink-0 w-16 h-20 bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] rounded-lg flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
                Sample Report: Metformin for NAFLD
              </h3>
              <p className="text-[#A1A1AA] mb-4">
                Generated on December 9, 2025 • 24 pages • 87 citations
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-[#0A0A0A] rounded-lg border border-[#1E1E1E]">
                  <div className="text-xs text-[#A1A1AA] mb-1">Overall Score</div>
                  <div className="text-xl font-bold text-[#3B82F6]">81%</div>
                </div>
                <div className="p-3 bg-[#0A0A0A] rounded-lg border border-[#1E1E1E]">
                  <div className="text-xs text-[#A1A1AA] mb-1">Confidence</div>
                  <div className="text-xl font-bold text-[#3B82F6]">High</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Executive Summary & Key Findings
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Multi-Agent Analysis Results
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Foresight Simulation & Risk Assessment
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Evidence Tables & Clinical Data
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Patent Landscape Analysis
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#A1A1AA]">
                    Complete References & Citations
                  </span>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-[#3B82F6] hover:bg-[#1D4ED8] text-[#F5F5F5] font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Sample PDF Report
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
