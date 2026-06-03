'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  BookOpen, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <motion.aside
        animate={{ width: isCollapsed ? 80 : 260 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col h-screen sticky top-0 bg-slate-950/40 backdrop-blur-xl border-r border-white/5 py-6 px-4 z-40 select-none justify-between overflow-hidden"
      >
        <div className="flex flex-col gap-8">
          {/* Logo / Brand Header */}
          <div className="flex items-center justify-between px-2 h-10 overflow-hidden">
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="relative p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <GraduationCap className="w-6 h-6" />
                    <div className="absolute inset-0 bg-emerald-500/20 blur-sm rounded-xl -z-10" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm tracking-wider uppercase text-white">
                      AETHER
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium tracking-widest">
                      STUDENT OS
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isCollapsed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto text-emerald-400"
              >
                <GraduationCap className="w-8 h-8 filter drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              </motion.div>
            )}

            {/* Toggle Arrow Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/5 text-zinc-400 hover:text-white transition-all duration-200 hidden md:block"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className="relative flex items-center h-12 w-full rounded-xl cursor-pointer focus:outline-none transition-colors group"
                >
                  {/* Selection Indicator with layoutId */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebarActiveBackground"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-lime-500/5 border border-emerald-500/20 rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    >
                      <div className="absolute left-0 top-3 bottom-3 w-1 bg-gradient-to-b from-emerald-500 to-lime-500 rounded-full" />
                    </motion.div>
                  )}

                  <div className="flex items-center px-4 gap-4 z-10 w-full">
                    <Icon 
                      className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${
                        isActive 
                          ? 'text-emerald-400 filter drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]' 
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`} 
                    />
                    
                    {!isCollapsed && (
                      <span 
                        className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'
                        }`}
                      >
                        {item.label}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer User Info */}
        <div className="flex items-center gap-3 border-t border-white/5 pt-4 overflow-hidden">
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-lime-500 p-[1px] flex-shrink-0">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
              D
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-slate-900 rounded-full" />
          </div>
          
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col overflow-hidden text-left"
            >
              <span className="text-xs font-semibold text-white truncate">Devlyn</span>
              <span className="text-[10px] text-zinc-500 truncate">devlyn@aether.edu</span>
            </motion.div>
          )}
        </div>
      </motion.aside>

      {/* Floating Bottom Nav for Mobile Screen Size */}
      <nav className="md:hidden fixed bottom-6 left-4 right-4 h-16 bg-slate-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-around px-4 z-50 shadow-2xl shadow-emerald-950/20">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center py-2 px-3 focus:outline-none transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="mobileActiveBackground"
                  className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              
              <Icon 
                className={`w-5 h-5 transition-colors relative z-10 ${
                  isActive 
                    ? 'text-emerald-400 filter drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]' 
                    : 'text-zinc-500'
                }`} 
              />
              <span 
                className={`text-[9px] mt-1 font-semibold tracking-wider relative z-10 transition-colors ${
                  isActive ? 'text-emerald-300' : 'text-zinc-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
