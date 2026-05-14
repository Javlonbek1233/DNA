import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swords, Shield, Zap, Target, History, Trophy, Activity, Users } from 'lucide-react';
import { db, useFirebase } from './FirebaseProvider';
import { onSnapshot, collection, query, where, limit } from 'firebase/firestore';
import { BattleRecord } from '../types';
import { cn } from '../lib/utils';

export default function BattleStation() {
  const { user } = useFirebase();
  const [activeBattles, setActiveBattles] = useState<BattleRecord[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'battles'), where('status', '==', 'waiting'), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const battles = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BattleRecord));
      setActiveBattles(battles);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-sm font-mono text-[#00f2ff] uppercase tracking-[0.2em]">Multiplayer Engagement</h2>
        <h1 className="text-4xl font-bold text-white tracking-tighter uppercase italic">Evolution Battleground</h1>
        <p className="text-gray-400 max-w-xl text-sm font-mono uppercase tracking-wide">
          Pit your genetic creations against global rivals in a high-speed survival simulation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Active Battles */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#00f2ff]" />
              AVAILABLE NODES
            </h3>
            <button 
              onClick={() => setIsSearching(true)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] text-white font-mono uppercase tracking-widest hover:bg-white/10"
            >
              Initialize Node
            </button>
          </div>

          <div className="space-y-4">
            {activeBattles.length === 0 ? (
              <div className="bg-black/20 border border-white/5 rounded-2xl p-12 text-center text-gray-500 font-mono text-xs italic">
                Scanning for active evolution signals...
              </div>
            ) : (
              activeBattles.map((battle) => (
                <motion.div 
                  key={battle.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-center justify-between group hover:border-[#00f2ff]/30 transition-all"
                >
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 group-hover:border-[#00f2ff]/20">
                      <Users className="w-6 h-6 text-gray-400 group-hover:text-[#00f2ff] transition-colors" />
                    </div>
                    <div>
                      <p className="text-white font-bold tracking-tight uppercase">BATTLE NODE #{battle.id.slice(0, 4)}</p>
                      <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Waiting for Opponent</p>
                    </div>
                  </div>
                  <button className="px-6 py-2 bg-[#00f2ff] text-black font-bold uppercase text-[10px] tracking-widest rounded-lg hover:scale-105 transition-transform">
                    Engage
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Right: Leaderboard / Stats */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#00f2ff]/10 to-transparent border border-[#00f2ff]/20 rounded-3xl p-8 space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-4">
              Top Technocytes
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Xenomorph Pr', wins: 45, color: '#00f2ff' },
                { name: 'Neon Drake', wins: 38, color: '#ff00ff' },
                { name: 'Cyber Kraken', wins: 31, color: '#ffffff' },
              ].map((leader, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-gray-500">0{i+1}</span>
                    <span className="text-xs text-white font-medium uppercase tracking-tighter">{leader.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-3 h-3 text-[#00f2ff]" />
                    <span className="text-[10px] font-bold text-[#00f2ff]">{leader.wins}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-3 bg-white/5 text-gray-400 text-[10px] font-mono uppercase tracking-widest border border-white/10 rounded-xl hover:bg-white/10 transition-all">
              View Hall of Fame
            </button>
          </div>

          <div className="bg-black/40 border border-white/5 rounded-3xl p-8 flex flex-col items-center text-center space-y-4">
            <Shield className="w-8 h-8 text-[#ff00ff] animate-pulse" />
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Defense Shield 92%</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Your species is reinforced against thermal attacks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
