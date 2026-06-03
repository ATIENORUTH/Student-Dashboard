'use client';

import { useEffect } from 'react';
import { ShieldAlert, RefreshCw, Terminal } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function Error({ error, unstable_retry }: ErrorProps) {
  useEffect(() => {
    // Log telemetry error parameters
    console.error('System Failure telemetry logged:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#080c0a] text-white p-6 text-center select-none relative overflow-hidden">
      {/* Decorative glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg">
        {/* Futuristic glowing alert ring */}
        <div className="p-4 bg-red-500/10 text-red-400 rounded-full border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse">
          <ShieldAlert className="w-12 h-12" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest font-mono">
            SYS_FAULT: CORE_UNAVAILABLE
          </span>
          <h2 className="text-2xl font-black text-white tracking-wide">
            Critical Telemetry Failure
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mt-1 mx-auto">
            The core engine was unable to load parameters from the network or database node. Review developer logs.
          </p>
        </div>

        {/* Console details stack */}
        <div className="w-full bg-slate-950/80 border border-white/5 p-4 rounded-xl text-left font-mono text-[10px] text-zinc-500 flex flex-col gap-1.5 shadow-inner">
          <div className="flex items-center gap-1.5 text-zinc-400 border-b border-white/5 pb-2 mb-1.5">
            <Terminal className="w-3.5 h-3.5 text-red-400" />
            <span>Diagnostics Console</span>
          </div>
          <div><span className="text-red-400/80 font-bold">DIGEST:</span> {error.digest || '0xUNKNOWN'}</div>
          <div className="break-all"><span className="text-red-400/80 font-bold">ERROR:</span> {error.message || 'No description provided'}</div>
        </div>

        {/* Retry controls */}
        <button
          onClick={() => unstable_retry()}
          className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-200 hover:text-white font-bold rounded-xl text-xs transition-all duration-300 cursor-pointer active:scale-95 shadow-lg shadow-red-950/20"
        >
          <RefreshCw className="w-4 h-4 animate-spin-slow" />
          <span>Re-Calibrate System Nodes</span>
        </button>
      </div>
    </div>
  );
}
