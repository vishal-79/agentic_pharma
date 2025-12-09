'use client';

import { motion } from 'framer-motion';
import ForesightCone from './ForesightCone';
import MemoryMap from './MemoryMap';
import MorphogenicGraph from './MorphogenicGraph';
import CandidateCard from './CandidateCard';
import { fadeInUp, staggerContainer } from '@/app/lib/animations';

export default function Visualizations() {
  return (
    <section id="visualizations" className="py-24 bg-gradient-to-b from-[#0A0A0A] to-[#111214]">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-4">
            Data Visualizations
          </h2>
          <p className="text-xl text-[#A1A1AA] max-w-3xl mx-auto">
            Interactive visualizations of foresight predictions, memory maps, and morphogenic networks
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Foresight Cone */}
          <ForesightCone />

          {/* Memory Map */}
          <MemoryMap />

          {/* Morphogenic Graph */}
          <MorphogenicGraph />

          {/* Candidate Card */}
          <CandidateCard />
        </div>
      </motion.div>
    </section>
  );
}
