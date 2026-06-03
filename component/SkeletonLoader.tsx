'use client';

import { motion } from 'framer-motion';

export function CourseCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl glass-panel p-6 border border-white/5 min-h-[160px] flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-2 w-2/3">
          {/* Module tag placeholder */}
          <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
          {/* Title placeholder */}
          <div className="h-5 w-full bg-white/10 rounded-md animate-pulse mt-1" />
          <div className="h-5 w-4/5 bg-white/10 rounded-md animate-pulse" />
        </div>
        {/* Icon placeholder */}
        <div className="p-5 bg-white/5 rounded-xl border border-white/10 animate-pulse" />
      </div>

      {/* Progress placeholder */}
      <div className="mt-8 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="h-3 w-20 bg-white/5 rounded animate-pulse" />
          <div className="h-3 w-8 bg-white/10 rounded animate-pulse" />
        </div>
        <div className="w-full h-2.5 bg-slate-950/80 rounded-full border border-white/5 overflow-hidden p-[2px]">
          <div className="h-full w-1/3 bg-white/15 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function BentoTileSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl glass-panel border border-white/5 p-6 min-h-[120px] flex flex-col gap-4 animate-pulse ${className}`}>
      <div className="h-4 w-1/4 bg-white/10 rounded" />
      <div className="h-8 w-1/2 bg-white/10 rounded-md" />
      <div className="flex-1 bg-white/5 rounded-xl min-h-[80px]" />
    </div>
  );
}

export default function SkeletonLoader() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
    </div>
  );
}
