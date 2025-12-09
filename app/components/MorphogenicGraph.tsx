'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { morphogenicGraphData } from '@/app/lib/mockData';
import { fadeInUp } from '@/app/lib/animations';

// Dynamically import ForceGraph2D to avoid SSR issues
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), {
  ssr: false,
});

export default function MorphogenicGraph() {
  const [graphData, setGraphData] = useState(morphogenicGraphData);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });

  useEffect(() => {
    if (containerRef.current) {
      const updateDimensions = () => {
        if (containerRef.current) {
          setDimensions({
            width: containerRef.current.offsetWidth,
            height: 400
          });
        }
      };
      updateDimensions();
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, []);

  const getNodeColor = (node: any) => {
    const stress = node.stress || 0;
    if (stress < 0.2) return '#3B82F6'; // Low stress - blue
    if (stress < 0.4) return '#A1A1AA'; // Medium stress - gray
    return '#EF4444'; // High stress - red
  };

  const getNodeSize = (node: any) => {
    return node.val || 5;
  };

  return (
    <motion.div
      variants={fadeInUp}
      className="bg-[#111214] border border-[#1E1E1E] rounded-lg p-6"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
          Morphogenic Evidence Graph
        </h3>
        <p className="text-[#A1A1AA]">
          Network visualization showing evidence diffusion across biological entities
        </p>
      </div>

      <div ref={containerRef} className="bg-[#0A0A0A] rounded-lg overflow-hidden border border-[#1E1E1E]">
        {typeof window !== 'undefined' && (
          <ForceGraph2D
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor="#0A0A0A"
            nodeLabel={(node: any) => `${node.name}\nStress: ${(node.stress * 100).toFixed(0)}%`}
            nodeColor={getNodeColor}
            nodeVal={getNodeSize}
            linkColor={() => '#1E1E1E'}
            linkWidth={1.5}
            nodeCanvasObject={(node: any, ctx, globalScale) => {
              const label = node.name;
              const fontSize = 12 / globalScale;
              ctx.font = `${fontSize}px Inter, system-ui`;
              
              // Draw node circle
              ctx.beginPath();
              ctx.arc(node.x, node.y, getNodeSize(node) / 2, 0, 2 * Math.PI);
              ctx.fillStyle = getNodeColor(node);
              ctx.fill();

              // Draw label
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = '#F5F5F5';
              ctx.fillText(label, node.x, node.y + getNodeSize(node) / 2 + fontSize + 2);
            }}
            d3AlphaDecay={0.02}
            d3VelocityDecay={0.3}
          />
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-3 bg-[#0A0A0A] rounded-lg border border-[#1E1E1E]">
          <div className="w-4 h-4 rounded-full bg-[#3B82F6]" />
          <div>
            <div className="text-sm font-semibold text-[#F5F5F5]">Low Stress</div>
            <div className="text-xs text-[#A1A1AA]">0-20%</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-[#0A0A0A] rounded-lg border border-[#1E1E1E]">
          <div className="w-4 h-4 rounded-full bg-[#A1A1AA]" />
          <div>
            <div className="text-sm font-semibold text-[#F5F5F5]">Medium Stress</div>
            <div className="text-xs text-[#A1A1AA]">20-40%</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-[#0A0A0A] rounded-lg border border-[#1E1E1E]">
          <div className="w-4 h-4 rounded-full bg-[#EF4444]" />
          <div>
            <div className="text-sm font-semibold text-[#F5F5F5]">High Stress</div>
            <div className="text-xs text-[#A1A1AA]">&gt;40%</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
