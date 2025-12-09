'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/app/lib/animations';

export default function Footer() {
  return (
    <footer className="py-12 bg-[#0A0A0A] border-t border-[#1E1E1E]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-[#F5F5F5] mb-4">
              Morphogenic<span className="text-[#3B82F6]">AI</span>
            </h3>
            <p className="text-[#A1A1AA] text-sm leading-relaxed">
              A biomedical foresight system that anticipates failure, stabilizes reasoning,
              and discovers robust drug repurposing opportunities through multi-agent AI.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-semibold text-[#F5F5F5] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#problem" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
                  Problem Statement
                </a>
              </li>
              <li>
                <a href="#solution" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
                  Our Solution
                </a>
              </li>
              <li>
                <a href="#architecture" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#demo" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
                  Live Demo
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-semibold text-[#F5F5F5] mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                GitHub Repository
              </a>
              <a
                href="mailto:contact@morphogenicai.com"
                className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@morphogenicai.com
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeInUp}
          className="pt-8 border-t border-[#1E1E1E] flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-[#A1A1AA] text-sm">
            © 2025 Morphogenic Drug Repurposing Engine. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-[#A1A1AA] hover:text-[#3B82F6] transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
