import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Clock } from 'lucide-react';
import { useApp } from "../context/AppContext";

function ProgressBar() {
  const { tasks } = useApp();
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="glass-card dark:glass-card-dark p-10 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Clock className="w-24 h-24 text-emerald-500 rotate-12" />
      </div>

      <div className="flex justify-between items-end mb-10 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 shadow-inner">
              <Timer className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-2xl font-black tracking-tighter text-slate-800 dark:text-white">Daily Target</h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Completion Index</p>
        </div>
        <div className="text-right">
          <motion.span 
            key={progress}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black bg-gradient-to-br from-emerald-600 to-teal-400 bg-clip-text text-transparent tracking-tighter"
          >
            {progress}%
          </motion.span>
        </div>
      </div>

      <div className="space-y-8 relative z-10">
        <div className="w-full bg-slate-100 dark:bg-white/5 rounded-full h-6 relative overflow-hidden border border-slate-200 dark:border-white/10 p-1.5 shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 h-full rounded-full shadow-[0_0_30px_rgba(16,185,129,0.5)] relative"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          </motion.div>
        </div>
        
        <div className="flex justify-between items-center bg-slate-50 dark:bg-white/5 p-5 rounded-[1.5rem] border border-slate-200 dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-3">
            <div className={`w-3.5 h-3.5 rounded-full ${progress > 50 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse' : 'bg-amber-500'}`} />
            <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Status: {progress > 80 ? 'Mastery' : progress > 50 ? 'Optimal' : 'Starting'}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-black text-slate-800 dark:text-white tracking-tight">{completed} / {total} Missions</p>
          </div>
        </div>
      </div>
      
      <div className="mt-10 grid grid-cols-2 gap-5">
        <div className="p-4 bg-emerald-500/5 rounded-[1.25rem] border border-emerald-500/10 shadow-sm">
          <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 opacity-60">Estimated End</p>
          <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 tracking-tight">18:30 PM</p>
        </div>
        <div className="p-4 bg-teal-500/5 rounded-[1.25rem] border border-teal-500/10 shadow-sm">
          <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 opacity-60">Current Streak</p>
          <p className="text-sm font-black text-teal-600 dark:text-teal-400 tracking-tight">5 Days</p>
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
