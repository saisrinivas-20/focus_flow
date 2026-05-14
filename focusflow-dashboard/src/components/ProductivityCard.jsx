import React from 'react';
import { TrendingUp, BarChart3, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

function ProductivityCard({ tasks = [] }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const score = completedTasks * 10;

  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.01 }}
      className="relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="glass-card dark:glass-card glass-card-light p-10 relative z-10 overflow-hidden">
        {/* Background Graphic */}
        <Activity className="absolute -right-8 -bottom-8 w-48 h-48 text-emerald-500/5 rotate-12 group-hover:scale-110 transition-transform duration-700" />
        
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <BarChart3 className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Current Status</h2>
              <p className="text-lg font-bold">Productivity</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-emerald-500 font-black text-sm bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <TrendingUp className="w-4 h-4" />
              <span>+24.8%</span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">Vs Yesterday</p>
          </div>
        </div>
        
        <div className="flex items-baseline gap-3 mb-8">
          <h1 className="text-7xl font-black tracking-tighter bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-emerald-400 bg-clip-text text-transparent">
            {score}
          </h1>
          <span className="text-slate-400 font-black text-xl uppercase tracking-widest">PTS</span>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-xs font-bold uppercase tracking-tighter text-slate-500">
            <span>Progress to Goal</span>
            <span>{Math.min(score, 100)}%</span>
          </div>
          <div className="h-3 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden border border-slate-200 dark:border-white/5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(score, 100)}%` }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            />
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/5 flex gap-6">
          <div className="flex-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Efficiency</p>
            <p className="text-sm font-bold text-emerald-500">High Speed</p>
          </div>
          <div className="flex-1 border-l border-slate-200 dark:border-white/5 pl-6">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Focus</p>
            <p className="text-sm font-bold text-teal-500">Deep Work</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductivityCard;
