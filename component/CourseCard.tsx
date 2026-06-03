'use client';

import { motion, Variants } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Course } from '@/lib/supabase/types';

interface CourseCardProps {
  course: Course;
  index: number;
}

const getGradientDetails = (iconName: string) => {
  switch (iconName) {
    case 'Zap':
    case 'Code2':
      return {
        meshClass: 'glow-mesh-cyan',
        borderColor: 'group-hover:border-lime-500/30',
        glowColor: 'rgba(132, 204, 22, 0.15)',
        iconBg: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
        barColor: 'from-emerald-600 to-lime-500',
        shadowColor: 'rgba(132, 204, 22, 0.4)',
      };
    case 'Cpu':
    case 'Palette':
      return {
        meshClass: 'glow-mesh-purple',
        borderColor: 'group-hover:border-emerald-500/30',
        glowColor: 'rgba(16, 185, 129, 0.15)',
        iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        barColor: 'from-green-700 to-emerald-500',
        shadowColor: 'rgba(16, 185, 129, 0.4)',
      };
    case 'Blocks':
    case 'Database':
      return {
        meshClass: 'glow-mesh-pink',
        borderColor: 'group-hover:border-amber-500/30',
        glowColor: 'rgba(245, 158, 11, 0.15)',
        iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        barColor: 'from-amber-600 to-yellow-500',
        shadowColor: 'rgba(245, 158, 11, 0.4)',
      };
    case 'Dna':
    case 'Brain':
    default:
      return {
        meshClass: 'glow-mesh-green',
        borderColor: 'group-hover:border-green-700/30',
        glowColor: 'rgba(6, 78, 59, 0.15)',
        iconBg: 'bg-green-950/20 text-emerald-500 border-green-900/30',
        barColor: 'from-green-800 to-emerald-600',
        shadowColor: 'rgba(6, 78, 59, 0.4)',
      };
  }
};

export default function CourseCard({ course, index }: CourseCardProps) {
  const gradient = getGradientDetails(course.icon_name);
  
  // Resolve Lucide Icon dynamically
  const IconComponent = (Icons as any)[course.icon_name] || Icons.BookOpen;

  // Staggered entry animation params
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: index * 0.1,
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ 
        y: -5,
        scale: 1.02,
        boxShadow: `0 15px 30px -10px rgba(0, 0, 0, 0.5), 0 0 25px ${gradient.glowColor}`
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`group relative overflow-hidden rounded-2xl glass-panel p-6 border border-white/5 transition-all duration-300 ${gradient.meshClass}`}
    >
      {/* Dynamic Grid Overlay inside Card for High Tech Grid Mesh Style */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
        {/* Top Info */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 group-hover:text-zinc-400 transition-colors">
              Core Module {index + 1}
            </span>
            <h3 className="text-base font-bold text-white leading-tight tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all duration-300">
              {course.title}
            </h3>
          </div>
          
          <div className={`p-2.5 rounded-xl border ${gradient.iconBg} shadow-inner transition-transform duration-300 group-hover:scale-110`}>
            <IconComponent className="w-5 h-5" />
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-8 flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-zinc-400">Sync Progress</span>
            <span className="text-white group-hover:text-lime-400 transition-colors duration-300 font-mono">
              {course.progress}%
            </span>
          </div>

          {/* Progress Bar Track */}
          <div className="w-full h-2.5 bg-slate-950/80 rounded-full overflow-hidden p-[2px] border border-white/5">
            {/* Animated Progress Bar fill */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ 
                type: 'spring', 
                stiffness: 80, 
                damping: 15, 
                delay: 0.3 + (index * 0.1) 
              }}
              style={{ boxShadow: `0 0 10px ${gradient.shadowColor}` }}
              className={`h-full rounded-full bg-gradient-to-r ${gradient.barColor}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
