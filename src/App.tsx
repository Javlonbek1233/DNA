/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FirebaseProvider, useFirebase } from './components/FirebaseProvider';
import DNAViewport from './components/ThreeDNA';
import { Dna, FlaskConical, History, Swords, Info, User as UserIcon, LogOut, ChevronRight, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import AIAssistant from './components/AIAssistant';
import LabHome from './components/LabHome';
import SpeciesPanel from './components/SpeciesPanel';
import EvolutionTimeline from './components/EvolutionTimeline';
import BattleStation from './components/BattleStation';

function AppContent() {
  const { user, login, logout, loading } = useFirebase();
  const [activeTab, setActiveTab] = useState<'home' | 'customize' | 'timeline' | 'battle'>('home');
  const [isAiOpen, setIsAiOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-screen w-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#00f2ff] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#00f2ff] font-mono animate-pulse tracking-widest text-xs uppercase">Initializing Lab Systems...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-screen relative overflow-hidden bg-[#020617]">
        <DNAViewport />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="max-w-md w-full mx-4 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl text-center space-y-6">
            <h1 className="text-4xl font-bold text-white tracking-tighter uppercase italic">DNA Forge</h1>
            <p className="text-gray-400 font-mono text-sm">Welcome to the future of biological engineering. Authenticate to proceed with evolution simulation.</p>
            <button 
              onClick={login}
              className="w-full py-4 bg-[#00f2ff] hover:bg-[#00d8e6] text-black font-bold uppercase tracking-widest transition-all rounded"
            >
              Initialize Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'home', icon: Info, label: 'Overview' },
    { id: 'customize', icon: Dna, label: 'DNA Forge' },
    { id: 'timeline', icon: History, label: 'Timeline' },
    { id: 'battle', icon: Swords, label: 'Battles' },
  ];

  return (
    <div className="h-screen w-screen bg-[#020617] flex overflow-hidden selection:bg-[#00f2ff]/30">
      {/* Dynamic Background */}
      <DNAViewport />

      {/* Holographic Overlay Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_100%,100%_2px,3px_100%]" />

      {/* Side Navigation */}
      <nav className="w-20 lg:w-64 border-r border-white/5 bg-black/20 backdrop-blur-md z-40 flex flex-col items-center lg:items-stretch py-8 overflow-hidden shrink-0">
        <div className="px-6 mb-12 hidden lg:block">
          <h1 className="text-2xl font-bold text-white tracking-tighter uppercase italic flex items-center gap-2">
            Dna <span className="text-[#00f2ff]">Forge</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em] mt-1">Research V.2.0.4</p>
        </div>

        <div className="flex-1 space-y-4 px-3 lg:px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "w-full flex items-center gap-4 p-3 rounded-lg transition-all group relative",
                activeTab === item.id 
                  ? "bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20 shadow-[0_0_20px_rgba(0,242,255,0.05)]" 
                  : "text-gray-500 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="hidden lg:block text-sm font-medium tracking-tight whitespace-nowrap">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute left-0 w-1 h-6 bg-[#00f2ff] rounded-r-full hidden lg:block"
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto px-4 space-y-4 border-t border-white/5 pt-8">
          <button 
            onClick={() => setIsAiOpen(true)}
            className="w-full flex items-center gap-4 p-3 rounded-lg text-[#ff00ff] hover:bg-[#ff00ff]/10 transition-all border border-transparent hover:border-[#ff00ff]/20"
          >
            <BrainCircuit className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block text-sm font-medium">Bio-AI Assistant</span>
          </button>
          <div className="flex items-center gap-3 p-3 text-gray-500 group cursor-pointer" onClick={logout}>
            <LogOut className="w-5 h-5 shrink-0 group-hover:text-red-400 transition-colors" />
            <span className="hidden lg:block text-xs uppercase tracking-widest font-mono">Terminate Session</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto relative z-10 px-6 lg:px-12 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'home' && <LabHome />}
            {activeTab === 'customize' && <SpeciesPanel />}
            {activeTab === 'timeline' && <EvolutionTimeline />}
            {activeTab === 'battle' && <BattleStation />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* AI Assistant Drawer */}
      <AIAssistant isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}
