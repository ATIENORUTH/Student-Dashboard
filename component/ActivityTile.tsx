'use client';

import { motion } from 'framer-motion';
import { BarChart3, Clock, TrendingUp, ShieldAlert, BrainCircuit } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', hours: 4.5, active: true },
  { day: 'Tue', hours: 6.2, active: true },
  { day: 'Wed', hours: 3.8, active: false },
  { day: 'Thu', hours: 8.5, active: true },
  { day: 'Fri', hours: 5.0, active: true },
  { day: 'Sat', hours: 2.1, active: false },
  { day: 'Sun', hours: 4.0, active: true },
];

export default function ActivityTile() {
  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div className="relative overflow-hidden rounded-2xl glass-panel p-6 border border-white/5 h-full flex flex-col justify-between">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-zinc-500/5 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">Cognitive Activity</h3>
            <p className="text-[10px] text-zinc-500 font-mono uppercase">Sync Cycle: 24h</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
          <TrendingUp className="w-3 h-3" />
          <span>+14.2%</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="relative z-10 grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-950/40 border border-white/5 rounded-xl p-3.5 flex items-center gap-3">
          <Clock className="w-4 h-4 text-amber-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase font-semibold">Study Time</span>
            <span className="text-sm font-bold text-white font-mono">34.3h <span className="text-[10px] text-zinc-400 font-normal">/wk</span></span>
          </div>
        </div>
        <div className="bg-slate-950/40 border border-white/5 rounded-xl p-3.5 flex items-center gap-3">
          <BarChart3 className="w-4 h-4 text-zinc-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase font-semibold">Efficiency</span>
            <span className="text-sm font-bold text-white font-mono">92.4%</span>
          </div>
        </div>
      </div>

      {/* Interactive Bar Chart */}
      <div className="relative z-10 flex items-end justify-between h-40 gap-2 px-2 mt-auto">
        {weeklyData.map((data, index) => {
          const heightPercent = (data.hours / maxHours) * 100;
          return (
            <div key={data.day} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
              <div className="relative w-full flex justify-center items-end h-full">
                {/* Tooltip value */}
                <div className="absolute -top-8 bg-slate-950 border border-amber-500/20 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                  {data.hours} hrs
                </div>

                {/* Pulsing glow background for active days */}
                {data.active && (
                  <div 
                    style={{ height: `${heightPercent}%` }}
                    className="absolute bottom-0 w-2.5 bg-amber-500/10 blur-[6px] rounded-full group-hover:bg-amber-500/20 transition-all duration-300"
                  />
                )}

                {/* Animated bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 80, 
                    damping: 12, 
                    delay: 0.1 + (index * 0.05) 
                  }}
                  className={`w-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                    data.active 
                      ? 'bg-gradient-to-t from-zinc-600 to-amber-500 group-hover:to-amber-400' 
                      : 'bg-zinc-800 group-hover:bg-zinc-700'
                  }`}
                />
              </div>

              {/* Day Label */}
              <span className={`text-[10px] font-semibold tracking-wider transition-colors duration-200 ${
                data.active ? 'text-zinc-400 group-hover:text-white' : 'text-zinc-600'
              }`}>
                {data.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
