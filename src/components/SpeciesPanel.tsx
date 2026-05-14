import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Dna, Activity, Brain, Shield, Zap, Search, ChevronRight, Binary, Microscope } from 'lucide-react';
import { generateNewSpecies, GeneratedSpecies } from '../services/geminiService';
import { cn } from '../lib/utils';

export default function SpeciesPanel() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedSpecies | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    try {
      const data = await generateNewSpecies(prompt);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-sm font-mono text-[#ff00ff] uppercase tracking-[0.2em]">Gene Sequencing Module</h2>
          <h1 className="text-4xl font-bold text-white tracking-tighter uppercase italic">AI Species Forge</h1>
        </div>
      </div>

      {/* Input Section */}
      <div className="max-w-3xl space-y-6">
        <div className="relative group">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the environment or traits (e.g., 'A creature adapted for a high-gravity planet with bioluminescent communication')..."
            className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 pt-8 text-white min-h-[150px] focus:outline-none focus:border-[#00f2ff]/50 transition-all font-mono text-sm leading-relaxed"
          />
          <div className="absolute top-3 left-6 flex items-center gap-2 text-[10px] text-gray-500 font-mono uppercase tracking-widest">
            <Binary className="w-3 h-3" />
            <span>Evolutionary Parameters</span>
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className={cn(
              "absolute bottom-6 right-6 px-8 py-3 rounded-xl font-bold uppercase tracking-widest flex items-center gap-2 transition-all",
              isGenerating || !prompt.trim()
                ? "bg-white/5 text-gray-600 cursor-not-allowed"
                : "bg-[#00f2ff] text-black hover:bg-[#00d8e6] shadow-[0_0_20px_rgba(0,242,255,0.2)]"
            )}
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 animate-spin" />
                Sequencing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Ignite Forge
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Section */}
      <AnimatePresence>
        {result && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Main Spec Card */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                  <Dna className="w-48 h-48 rotate-12" />
                </div>
                
                <div className="space-y-1">
                  <h2 className="text-3xl font-bold text-[#00f2ff] tracking-tight">{result.name}</h2>
                  <p className="text-gray-400 font-mono text-xs uppercase tracking-widest leading-relaxed">
                    Species ID: {Math.random().toString(36).substring(7).toUpperCase()}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {result.majorTraits.map((trait, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                      {trait}
                    </span>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <History className="w-3 h-3" />
                    Evolutionary History
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    {result.description}
                  </p>
                </div>

                <div className="bg-black/40 rounded-2xl p-6 border border-white/5 space-y-4">
                  <h4 className="text-[10px] font-mono text-[#ff00ff] uppercase tracking-widest flex items-center gap-2">
                    <Microscope className="w-3 h-3" />
                    Scientific Analysis
                  </h4>
                  <p className="text-xs text-gray-400 font-mono leading-loose">
                    {result.explanation}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              <div className="bg-black/40 border border-white/5 rounded-3xl p-8 space-y-8">
                <h3 className="text-xs font-mono text-white uppercase tracking-widest text-center border-b border-white/5 pb-4">
                  Biological Metrics
                </h3>
                
                <div className="space-y-8">
                  {[
                    { label: 'Adaptability', value: result.stats.adaptability, icon: Globe, color: 'blue' },
                    { label: 'Intelligence', value: result.stats.intelligence, icon: Brain, color: 'purple' },
                    { label: 'Defense', value: result.stats.survival, icon: Shield, color: 'emerald' },
                    { label: 'Energy', value: result.stats.energy, icon: Zap, color: 'yellow' },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest">
                        <span className="flex items-center gap-2 text-gray-500">
                          <stat.icon className="w-3 h-3" />
                          {stat.label}
                        </span>
                        <span className="text-white font-bold">{stat.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stat.value}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className={cn(
                            "h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]",
                            stat.color === 'blue' && "bg-blue-500 shadow-blue-500/50",
                            stat.color === 'purple' && "bg-purple-500 shadow-purple-500/50",
                            stat.color === 'emerald' && "bg-emerald-500 shadow-emerald-500/50",
                            stat.color === 'yellow' && "bg-yellow-500 shadow-yellow-500/50"
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#00f2ff]/5 border border-[#00f2ff]/20 rounded-3xl p-6 text-center space-y-4">
                <h4 className="text-[10px] font-mono text-[#00f2ff] uppercase tracking-widest">DNA SEQUENCE</h4>
                <div className="bg-black/60 p-4 rounded-xl">
                  <p className="text-[10px] font-mono text-[#00f2ff] break-all opacity-50 uppercase tracking-tighter line-clamp-3">
                    {result.dnaSequence}
                  </p>
                </div>
                <button className="w-full py-3 bg-[#00f2ff] text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-transform">
                  Persist in Database
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Internal icons for the stats
function Globe(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
  );
}

function History(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
  );
}
