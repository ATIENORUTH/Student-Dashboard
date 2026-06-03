'use client';

import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  Sparkles, 
  Search, 
  Bell, 
  Cpu, 
  Terminal, 
  CheckCircle,
  Database,
  Brain,
  ShieldCheck
} from 'lucide-react';
import Sidebar from '@/component/Sidebar';
import ActivityTile from '@/component/ActivityTile';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

// Checklist items for a quick interactive dashboard tile
const quickTasks = [
  { id: 1, text: 'Calibrate Quantum Entanglement feed', done: true },
  { id: 2, text: 'Initialize Deep Learning neural paths', done: false },
  { id: 3, text: 'Confirm Bio-Mimetic mesh structure', done: false },
  { id: 4, text: 'Compile Spatio-Temporal logic matrices', done: true },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState(quickTasks);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Stagger parameters for entry animation of bento cells
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-zinc-100 flex-col md:flex-row relative">
      {/* Background drift effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] animate-glow-drift -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lime-500/5 rounded-full blur-[120px] animate-glow-drift -z-10 pointer-events-none" />
      
      {/* Left Collapsible Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full pb-28 md:pb-8">
        
        {/* Top Floating Dashboard Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                L5 Research Level
              </span>
              <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-ping" />
              <span className="text-[10px] text-zinc-500 font-mono">NODE SYNCED</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-1 leading-tight tracking-tight">
              Control Panel
            </h1>
          </div>

          {/* Interactive controls */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <input 
                type="text" 
                placeholder="Search telemetry..."
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-slate-950/60 border border-white/5 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
              />
              <Search className="absolute left-3.5 top-3 w-3.5 h-3.5 text-zinc-500" />
            </div>
            <button className="p-2.5 rounded-xl border border-white/5 bg-slate-950/60 hover:bg-slate-900/60 text-zinc-400 hover:text-emerald-400 transition-colors relative cursor-pointer">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full filter drop-shadow-[0_0_4px_rgba(16,185,129,0.8)]" />
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full"
          >
            {/* Cell 1: Welcome/Hero Tile - spans 2 columns in large screens */}
            <motion.div 
              variants={itemVariants}
              className="lg:col-span-2 relative overflow-hidden rounded-2xl glass-panel p-6 md:p-8 border border-white/5 flex flex-col justify-between"
            >
              {/* Futuristic grid pattern mesh */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6">
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <Sparkles className="w-4 h-4 text-glow-emerald" />
                    <span>Aether Systems Active</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-white mt-3 tracking-wide">
                    Welcome back, Devlyn.
                  </h2>
                  <p className="text-xs text-zinc-400 mt-2 max-w-md leading-relaxed">
                    Your cognitive models are operating at optimal load. Supabase synchronization is complete. Proceed to modules to continue curriculum calibration.
                  </p>
                </div>

                {/* Cybernetic metrics grid */}
                <div className="grid grid-cols-2 gap-3 min-w-[200px]">
                  <div className="bg-slate-950/60 rounded-xl p-3.5 border border-white/5 flex flex-col justify-between">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">Core Sync</span>
                    <span className="text-sm font-bold text-lime-400 font-mono mt-1 flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" /> 98.4%
                    </span>
                  </div>
                  <div className="bg-slate-950/60 rounded-xl p-3.5 border border-white/5 flex flex-col justify-between">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">Neural Index</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono mt-1 flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" /> Lvl 24
                    </span>
                  </div>
                  <div className="bg-slate-950/60 rounded-xl p-3.5 border border-white/5 flex flex-col justify-between col-span-2">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">System Standing</span>
                    <span className="text-xs font-bold text-green-400 mt-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" /> NOMINAL (0xEA)
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Cell 2: Activity Tile (Chart) */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <ActivityTile />
            </motion.div>

            {/* Cell 3: Main Courses Section - Full width list of card elements */}
            <motion.div 
              variants={itemVariants} 
              className="lg:col-span-3 flex flex-col gap-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-white tracking-wide">Dynamic Course Feed</h2>
                  <p className="text-xs text-zinc-500">Real-time educational database streams</p>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono">SUPABASE DATASOURCE</span>
              </div>
              
              {/* Course grid injected from Server Component page */}
              {children}
            </motion.div>

            {/* Cell 4: System Checklist / Interactive Tasks */}
            <motion.div 
              variants={itemVariants}
              className="lg:col-span-2 rounded-2xl glass-panel p-6 border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white tracking-wide">Curriculum Calibration Logs</h3>
                </div>
                <div className="flex flex-col gap-3">
                  {tasks.map(task => (
                    <div 
                      key={task.id} 
                      onClick={() => toggleTask(task.id)}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950/30 border border-white/5 hover:border-emerald-500/20 hover:bg-slate-900/20 transition-all cursor-pointer select-none group"
                    >
                      <span className={`text-xs transition-colors ${task.done ? 'text-zinc-500 line-through' : 'text-zinc-300 group-hover:text-white'}`}>
                        {task.text}
                      </span>
                      <CheckCircle 
                        className={`w-4 h-4 transition-colors ${
                          task.done ? 'text-emerald-400 filter drop-shadow-[0_0_4px_rgba(16,185,129,0.5)]' : 'text-zinc-600 group-hover:text-zinc-400'
                        }`} 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Cell 5: Quick Diagnostics Hardware */}
            <motion.div 
              variants={itemVariants}
              className="lg:col-span-1 rounded-2xl glass-panel p-6 border border-white/5 flex flex-col justify-between min-h-[200px] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-lime-500/5 to-emerald-500/5 pointer-events-none" />
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-amber-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white tracking-wide">Sync Hardware Diagnostics</h3>
              </div>
              <div className="flex flex-col gap-4 my-auto">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[10px] text-zinc-400 font-semibold">
                    <span>GRID CORE LOAD</span>
                    <span className="font-mono text-amber-500">42%</span>
                  </div>
                  <div className="h-1 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-amber-500 rounded-full w-[42%] shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[10px] text-zinc-400 font-semibold">
                    <span>MEMORY MATRIX BUFFER</span>
                    <span className="font-mono text-emerald-400">68%</span>
                  </div>
                  <div className="h-1 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-emerald-500 rounded-full w-[68%] shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  </div>
                </div>
              </div>
              <div className="text-[9px] text-zinc-500 font-mono text-right mt-4">
                NODE_ADDRESS: 0x7FFF0F8A
              </div>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h2 className="text-xl font-bold text-white">Curriculum Streams</h2>
              <p className="text-xs text-zinc-500 mt-1">Direct pipeline mapping of course progress from Supabase table</p>
            </div>
            
            {children}
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <ActivityTile />
            
            <div className="rounded-2xl glass-panel p-6 border border-white/5 flex flex-col justify-between min-h-[300px]">
              <div>
                <h3 className="text-sm font-bold text-white mb-2">Cognitive Calibrator Telemetry</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Real-time cognitive diagnostics capture the student study duration, efficiency, and database operations. Current session exhibits nominal stress levels with optimal retention metrics.
                </p>
              </div>
              
              <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5 flex flex-col gap-2 font-mono text-xs">
                <div className="flex justify-between"><span className="text-zinc-500">Latency:</span><span className="text-green-400">12ms</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Cache Hits:</span><span className="text-emerald-400">1,248</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Db Connects:</span><span className="text-amber-500">Supabase SSR</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Secure Protocol:</span><span className="text-yellow-400">TLS 1.3 AES-GCM</span></div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl glass-panel p-6 border border-white/5 max-w-xl flex flex-col gap-6"
          >
            <div>
              <h2 className="text-lg font-bold text-white">System Settings</h2>
              <p className="text-xs text-zinc-500 mt-1">Configure interface telemetry parameters</p>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center p-3.5 bg-slate-950/40 rounded-xl border border-white/5">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white">Quantum Glow Render Mode</span>
                  <span className="text-[10px] text-zinc-500">Enable advanced box-shadow animations</span>
                </div>
                <div className="w-10 h-6 bg-emerald-600 rounded-full p-1 cursor-pointer flex justify-end items-center">
                  <div className="w-4 h-4 bg-white rounded-full shadow" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-3.5 bg-slate-950/40 rounded-xl border border-white/5">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white">Supabase Live Subscriptions</span>
                  <span className="text-[10px] text-zinc-500">Real-time database triggers listener</span>
                </div>
                <div className="w-10 h-6 bg-lime-600 rounded-full p-1 cursor-pointer flex justify-end items-center">
                  <div className="w-4 h-4 bg-white rounded-full shadow" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-3.5 bg-slate-950/40 rounded-xl border border-white/5">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white">Telemetry Reporting</span>
                  <span className="text-[10px] text-zinc-500">Anonymously stream metrics to parent node</span>
                </div>
                <div className="w-10 h-6 bg-zinc-700 rounded-full p-1 cursor-pointer flex justify-start items-center">
                  <div className="w-4 h-4 bg-white rounded-full shadow" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </main>
    </div>
  );
}
