import React from 'react';
import { motion } from 'motion/react';
import { History, GitCommit, Search, TrendingUp, AlertCircle } from 'lucide-react';

const EventNode = ({ date, label, description, type, i }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: i * 0.1 }}
    className="relative pl-12 pb-12 group last:pb-0"
  >
    <div className="absolute left-0 top-0 h-full w-px bg-white/5 group-last:h-0">
      <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-[#00f2ff] shadow-[0_0_10px_rgba(0,242,255,0.8)]" />
    </div>
    
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-mono text-[#00f2ff] uppercase tracking-widest bg-[#00f2ff]/5 border border-[#00f2ff]/20 px-2 py-0.5 rounded">
          {date}
        </span>
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">Sequence {Math.floor(Math.random() * 1000)}</span>
      </div>
      <h3 className="text-lg font-bold text-white tracking-tight uppercase group-hover:text-[#00f2ff] transition-colors">
        {label}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed max-w-xl italic">
        {description}
      </p>
    </div>
  </motion.div>
);

export default function EvolutionTimeline() {
  const events = [
    { date: 'MAY 2026', label: 'DNA Forge Activation', description: 'Neural evolution nodes successfully initialized. Preliminary human sequencing began.' },
    { date: 'JUN 2026', label: 'Bioluminescence Breakthrough', description: 'First successful integration of deep-sea organic lighting into terrestrial mammalian DNA.' },
    { date: 'AUG 2026', label: 'Cognitive Expansion', description: 'Project Prometheus: Intelligence amplification protocols surpassed Grade 4 survival metrics.' },
    { date: 'OCT 2026', label: 'Xeno-Integration', description: 'Alien DNA mode successfully decrypted. First cross-atmospheric biological synthesis recorded.' },
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex items-end justify-between border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h2 className="text-sm font-mono text-[#00f2ff] uppercase tracking-[0.2em]">Research Chronology</h2>
          <h1 className="text-4xl font-bold text-white tracking-tighter uppercase italic">Evolution Timeline</h1>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="bg-black/40 border border-white/5 p-4 rounded-xl flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-[#ff00ff]" />
            <div>
              <p className="text-[10px] text-gray-500 font-mono uppercase">Mutation Rate</p>
              <p className="text-sm text-white font-bold tracking-tight">8.4% Increment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl">
        {events.map((event, i) => (
          <EventNode key={i} {...event} i={i} />
        ))}
      </div>

      <div className="bg-[#ff00ff]/5 border border-[#ff00ff]/20 rounded-3xl p-8 flex items-start gap-6 max-w-3xl">
        <div className="p-3 bg-[#ff00ff]/10 rounded-xl">
          <AlertCircle className="w-6 h-6 text-[#ff00ff]" />
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-white uppercase tracking-widest">Singularity Prediction</h4>
          <p className="text-xs text-gray-400 font-mono leading-relaxed uppercase opacity-60">
            Estimated timeline for total biological autonomy: Dec 2026. Automated sequencing models suggest a 94% probability of self-replicating neural structures.
          </p>
        </div>
      </div>
    </div>
  );
}
