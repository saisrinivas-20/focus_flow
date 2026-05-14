import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, color = "emerald" }) => {
  const colorMap = {
    emerald: "from-emerald-500/20 to-teal-500/5 text-emerald-500 border-emerald-500/20",
    blue: "from-blue-500/20 to-indigo-500/5 text-blue-500 border-blue-500/20",
    amber: "from-amber-500/20 to-orange-500/5 text-amber-500 border-amber-500/20",
    rose: "from-rose-500/20 to-pink-500/5 text-rose-500 border-rose-500/20"
  };

  const bgGradient = colorMap[color] || colorMap.emerald;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card dark:glass-card-dark p-8 relative overflow-hidden group cursor-pointer"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${bgGradient} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity`} />
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">{title}</p>
          <h3 className="text-4xl font-black tracking-tighter text-slate-800 dark:text-white">{value}</h3>
          
          {trend && (
            <div className="flex items-center gap-2 mt-4">
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {trend}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Since last week</span>
            </div>
          )}
        </div>
        
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${bgGradient} border shadow-lg`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
