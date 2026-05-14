import React from 'react';
import { Target, Zap, Shield, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

function FocusCard({ tasks = [] }) {
  const completed = tasks.filter((task) => task.completed).length;
  const focus = Math.min(completed * 8 + 40, 100); // More realistic calculation for "detail"

  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.01 }}
      className="relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="glass-card dark:glass-card glass-card-light p-10 relative z-10 overflow-hidden">
        {/* Background Graphic */}
        <Shield className="absolute -right-8 -bottom-8 w-48 h-48 text-teal-500/5 rotate-[-12deg] group-hover:scale-110 transition-transform duration-700" />
        
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-500/20">
              <Zap className="w-7 h-7 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <h2 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Session Level</h2>
              <p className="text-lg font-bold">Focus Mode</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/30">
            <Flame className="w-3.5 h-3.5 text-white animate-pulse" />
            <span className="text-[10px] font-black text-white uppercase tracking-tighter">On Fire</span>
          </div>
        </div>
        
        <div className="flex items-baseline gap-3 mb-8">
          <h1 className="text-7xl font-black tracking-tighter bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-teal-400 bg-clip-text text-transparent">
            {focus}
          </h1>
          <span className="text-slate-400 font-black text-xl uppercase tracking-widest">%</span>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Flow Intensity</span>
              <span className="text-xs font-bold text-teal-500">Intense</span>
            </div>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <div 
                  key={i} 
                  className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${i <= focus/10 ? 'bg-teal-500' : 'bg-slate-200 dark:bg-white/5'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-[#0f172a] bg-gradient-to-tr from-emerald-${i}00 to-teal-${i}00 flex items-center justify-center text-[10px] font-black text-white`}>
                    {i}
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">3 Teams Active</p>
            </div>
            <button className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase tracking-widest hover:underline">Details</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default FocusCard;
