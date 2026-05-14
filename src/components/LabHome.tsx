import React from 'react';
import { motion } from 'motion/react';
import { Activity, Zap, Cpu, Microscope, Globe, Atom } from 'lucide-react';
import { useFirebase } from './FirebaseProvider';

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-black/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl group hover:border-white/20 transition-all">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl bg-${color}/10`}>
        <Icon className={`w-6 h-6 text-${color}`} />
      </div>
      <div className="h-6 w-1 bg-white/10 rounded-full group-hover:bg-[#00f2ff] transition-all" />
    </div>
    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mb-1">{label}</p>
    <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
  </div>
);

export default function LabHome() {
  const { user } = useFirebase();

  return (
    <div className="space-y-12">
      {/* Welcome Hero */}
      <div className="space-y-4 max-w-2xl">
        <h2 className="text-sm font-mono text-[#00f2ff] uppercase tracking-[0.3em]">System Authentication Successful</h2>
        <h1 className="text-5xl font-bold text-white tracking-tighter leading-none">
          WELCOME BACK,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 uppercase italic">
            {user?.displayName?.split(' ')[0]}
          </span>
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          The DNA Forge is currently synchronized. All biological simulation nodes are at peak capacity. 
          Ready to initiate next-gen evolution sequencing?
        </p>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard icon={Activity} label="Evolution Rate" value="1.2 GB/sec" color="[#00f2ff]" />
        <StatCard icon={Zap} label="Simulation Energy" value="98.4%" color="[#ff00ff]" />
        <StatCard icon={Cpu} label="Neural Links" value="Active" color="green-400" />
      </div>

      {/* Lab Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative overflow-hidden group rounded-3xl bg-gradient-to-br from-white/10 to-transparent p-1">
          <div className="bg-[#050b1a] rounded-[22px] p-8 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Microscope className="w-5 h-5 text-[#00f2ff]" />
              ACTIVE RESEARCH
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Human Longevity Gene', progress: 78 },
                { label: 'Bioluminescent Skin Patch', progress: 45 },
                { label: 'Neural Web Integration', progress: 92 },
              ].map((task, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-mono uppercase tracking-widest text-gray-500">
                    <span>{task.label}</span>
                    <span>{task.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${task.progress}%` }}
                      transition={{ duration: 1.5, delay: i * 0.2 }}
                      className="h-full bg-[#00f2ff]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
            <Globe className="w-8 h-8 text-[#00f2ff]" />
          </div>
          <h3 className="text-lg font-bold text-white">GENETIC NETWORK</h3>
          <p className="text-sm text-gray-500 max-w-xs">Connecting to decentralized evolution nodes across the 24 sectors.</p>
          <button className="px-6 py-2 border border-[#00f2ff]/30 text-[#00f2ff] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#00f2ff]/10 transition-all">
            Refresh Link
          </button>
        </div>
      </div>
    </div>
  );
}
