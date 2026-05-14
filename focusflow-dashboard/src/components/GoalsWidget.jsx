import React from 'react';
import { Target, ArrowUpRight, Trophy, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

function GoalsWidget({ openRoadmap }) {
  const goals = [
    { text: "Finish React project", status: "In Progress", progress: 65, color: "emerald" },
    { text: "Practice coding", status: "Completed", progress: 100, color: "teal" },
    { text: "Read documentation", status: "Planned", progress: 15, color: "slate" },
    { text: "System Design", status: "Planned", progress: 0, color: "slate" },
  ];

  return (
    <div className="glass-card dark:glass-card-dark p-10 relative overflow-hidden group">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/5 blur-3xl group-hover:bg-emerald-500/10 transition-colors" />
      
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 shadow-inner"
          >
            <Trophy className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-black tracking-tighter text-slate-800 dark:text-white">Achievements</h2>
            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Season Roadmap</p>
          </div>
        </div>
        <button 
          onClick={openRoadmap}
          className="p-3 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/30 transition-all shadow-sm group"
        >
          <Star className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="space-y-8">
        {goals.map((goal, idx) => (
          <div key={idx} className="group relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`text-sm font-black tracking-tight ${goal.status === 'Completed' ? 'text-slate-400' : 'text-slate-800 dark:text-white'}`}>{goal.text}</span>
                <span className={`text-[8px] font-black uppercase tracking-[0.1em] px-2.5 py-1 rounded-lg border shadow-sm ${
                  goal.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' : 
                  goal.status === 'In Progress' ? 'bg-teal-500/10 text-teal-500 border-teal-500/10' : 
                  'bg-slate-50 dark:bg-white/5 text-slate-500 border-slate-200 dark:border-white/10'
                }`}>
                  {goal.status}
                </span>
              </div>
              <span className="text-[10px] font-black text-slate-400 tracking-widest">{goal.progress}%</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/10 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${goal.progress}%` }}
                transition={{ duration: 1.5, delay: idx * 0.1, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  goal.status === 'Completed' ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 
                  goal.status === 'In Progress' ? 'bg-gradient-to-r from-blue-500 to-indigo-400 shadow-[0_0_15px_rgba(59,130,246,0.4)]' : 
                  'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={openRoadmap}
        className="w-full mt-12 py-5 group border-2 border-dashed border-emerald-500/20 rounded-[2.5rem] text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.4em] hover:bg-emerald-500/5 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-3 active:scale-95"
      >
        <span>View Roadmap</span>
        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </motion.button>

      <div className="mt-10 pt-10 border-t border-slate-200 dark:border-white/10">
        <motion.div 
          whileHover={{ y: -5 }}
          onClick={openRoadmap}
          className="flex items-center justify-between p-6 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-[2rem] shadow-2xl shadow-emerald-600/30 cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-emerald-100 uppercase tracking-widest opacity-80">Lifetime Goals</p>
              <p className="text-2xl font-black text-white tracking-tighter">128</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-white opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </motion.div>
      </div>
    </div>
  );
}

export default GoalsWidget;
