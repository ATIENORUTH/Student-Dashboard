'use client';

import { unstable_catchError as catchError, type ErrorInfo } from 'next/error';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface ErrorFallbackProps {
  title: string;
}

function ErrorFallback(
  props: ErrorFallbackProps,
  { error, unstable_retry }: ErrorInfo
) {
  return (
    <div className="rounded-2xl bg-red-950/10 border border-red-500/20 p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[220px] backdrop-blur-xl relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(239, 68, 68, 0.05) 0%, transparent 80%) pointer-events-none" />
      
      <div className="p-3 bg-red-500/10 text-red-400 rounded-2xl border border-red-500/20 shadow-inner animate-pulse">
        <ShieldAlert className="w-8 h-8" />
      </div>
      <div>
        <h3 className="font-bold text-white text-base tracking-wide">{props.title}</h3>
        <p className="text-xs text-zinc-500 mt-2 max-w-md font-mono bg-slate-950/40 p-2.5 rounded-lg border border-white/5 truncate">
          {error?.message || 'A network error occurred.'}
        </p>
      </div>
      <button 
        onClick={() => unstable_retry()}
        className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-200 hover:text-white font-bold rounded-xl text-xs transition-all duration-300 cursor-pointer active:scale-95 shadow-lg shadow-red-950/20"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Re-Initialize Core</span>
      </button>
    </div>
  );
}

export default catchError(ErrorFallback);
