'use client';

import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { foresightConeData } from '@/app/lib/mockData';
import { fadeInUp } from '@/app/lib/animations';

export default function ForesightCone() {
  const chartData = foresightConeData.map((item, index) => ({
    name: item.scenario,
    mean: item.meanScore,
    upper: item.meanScore + item.stdDev,
    lower: Math.max(0, item.meanScore - item.stdDev),
    risk: item.riskValue,
    index
  }));

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-[#111214] border border-[#1E1E1E] rounded-lg p-6"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
          Foresight Cone Visualization
        </h3>
        <p className="text-[#A1A1AA]">
          PROMETHEON simulation showing confidence bands across multiple scenarios
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" />
          <XAxis 
            dataKey="name" 
            stroke="#A1A1AA"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#A1A1AA"
            domain={[0, 1]}
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111214',
              border: '1px solid #1E1E1E',
              borderRadius: '8px',
              color: '#F5F5F5'
            }}
            formatter={(value: number) => value.toFixed(3)}
          />
          
          {/* Confidence band (±1σ) */}
          <Area
            type="monotone"
            dataKey="upper"
            stroke="none"
            fill="url(#confidenceBand)"
          />
          <Area
            type="monotone"
            dataKey="lower"
            stroke="none"
            fill="#0A0A0A"
          />
          
          {/* Mean score line */}
          <Area
            type="monotone"
            dataKey="mean"
            stroke="#3B82F6"
            strokeWidth={3}
            fill="none"
            dot={{ fill: '#3B82F6', r: 4 }}
          />
          
          {/* Risk line */}
          <Area
            type="monotone"
            dataKey="risk"
            stroke="#EF4444"
            strokeWidth={2}
            strokeDasharray="5 5"
            fill="none"
            dot={{ fill: '#EF4444', r: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-6 flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#3B82F6]" />
          <span className="text-sm text-[#A1A1AA]">Mean Score</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-[#3B82F6] opacity-30" />
          <span className="text-sm text-[#A1A1AA]">±1σ Confidence Band</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#EF4444] border-dashed" />
          <span className="text-sm text-[#A1A1AA]">Risk Value</span>
        </div>
      </div>
    </motion.div>
  );
}
