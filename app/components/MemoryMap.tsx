'use client';

import { motion } from 'framer-motion';
import { memoryMapData } from '@/app/lib/mockData';
import { fadeInUp } from '@/app/lib/animations';

export default function MemoryMap() {
  const drugClasses = [...new Set(memoryMapData.map(d => d.drugClass))];
  const diseaseAreas = [...new Set(memoryMapData.map(d => d.diseaseArea))];

  const getCell = (drugClass: string, diseaseArea: string) => {
    return memoryMapData.find(
      d => d.drugClass === drugClass && d.diseaseArea === diseaseArea
    );
  };

  const getCellColor = (trust: number, fear: number) => {
    const netTrust = trust - fear;
    if (netTrust > 0.3) {
      return `rgba(59, 130, 246, ${trust})`;
    } else if (netTrust < -0.2) {
      return `rgba(239, 68, 68, ${fear})`;
    } else {
      return `rgba(161, 161, 170, 0.3)`;
    }
  };

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-[#111214] border border-[#1E1E1E] rounded-lg p-6"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
          Mnemonic Memory Map
        </h3>
        <p className="text-[#A1A1AA]">
          Fear/Trust heatmap across drug classes and disease areas
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="grid gap-1" style={{ gridTemplateColumns: `150px repeat(${diseaseAreas.length}, 120px)` }}>
            {/* Header row */}
            <div className="p-3 bg-[#0A0A0A] border border-[#1E1E1E]"></div>
            {diseaseAreas.map(disease => (
              <div key={disease} className="p-3 bg-[#0A0A0A] border border-[#1E1E1E] text-center">
                <span className="text-xs font-semibold text-[#F5F5F5]">{disease}</span>
              </div>
            ))}

            {/* Data rows */}
            {drugClasses.map(drugClass => (
              <>
                <div key={`label-${drugClass}`} className="p-3 bg-[#0A0A0A] border border-[#1E1E1E] flex items-center">
                  <span className="text-xs font-semibold text-[#F5F5F5]">{drugClass}</span>
                </div>
                {diseaseAreas.map(disease => {
                  const cell = getCell(drugClass, disease);
                  return (
                    <motion.div
                      key={`${drugClass}-${disease}`}
                      className="relative p-3 border border-[#1E1E1E] cursor-pointer group"
                      style={{
                        backgroundColor: cell ? getCellColor(cell.trust, cell.fear) : '#0A0A0A'
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {cell && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 bg-[#111214]/95 transition-opacity">
                          <span className="text-xs text-[#3B82F6] font-semibold">
                            Trust: {(cell.trust * 100).toFixed(0)}%
                          </span>
                          <span className="text-xs text-[#EF4444] font-semibold">
                            Fear: {(cell.fear * 100).toFixed(0)}%
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-4 bg-[#3B82F6] rounded" />
          <span className="text-sm text-[#A1A1AA]">High Trust</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-4 bg-[#A1A1AA] opacity-30 rounded" />
          <span className="text-sm text-[#A1A1AA]">Neutral</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-4 bg-[#EF4444] rounded" />
          <span className="text-sm text-[#A1A1AA]">High Fear</span>
        </div>
      </div>
    </motion.div>
  );
}
