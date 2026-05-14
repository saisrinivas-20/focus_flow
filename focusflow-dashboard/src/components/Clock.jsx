import React, { useEffect, useState } from "react";
import { Clock as ClockIcon, Globe, Calendar, ArrowRight } from "lucide-react";

function Clock({ openSchedule }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-8 bg-white dark:bg-[#0f172a]/60 border border-emerald-100 dark:border-white/5 p-3.5 rounded-[1.25rem] hidden lg:flex shadow-2xl shadow-emerald-900/[0.05] hover:border-emerald-500/20 transition-all duration-500 group/clock">
      <div className="flex items-center gap-5">
        <div className="w-12 h-12 bg-emerald-500/10 rounded-[1rem] flex items-center justify-center border border-emerald-500/20 shadow-inner group-hover/clock:scale-105 transition-transform duration-500">
          <ClockIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover/clock:rotate-[30deg] transition-transform duration-700" />
        </div>
        <div>
          <h2 className="text-2xl font-black tracking-tighter leading-none mb-1.5 text-emerald-600 dark:text-emerald-400">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            <span className="text-[10px] font-black text-slate-400 ml-2 uppercase tracking-[0.2em] opacity-60">{time.toLocaleTimeString([], { second: '2-digit' })}</span>
          </h2>
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-emerald-500/40" />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.25em] leading-none">
              IST - Kolkata
            </p>
          </div>
        </div>
      </div>
      
      <div className="h-10 w-[1.5px] bg-emerald-100 dark:bg-white/5 opacity-50" />

      {/* Clickable Upcoming Event */}
      <button 
        onClick={openSchedule}
        className="flex items-center gap-5 pr-2 group/event hover:bg-emerald-500/5 p-2 rounded-xl transition-all duration-500"
      >
        <div className="text-right">
          <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] leading-none mb-2 opacity-60 group-hover/event:opacity-100 transition-opacity">Schedule</p>
          <div className="flex items-center gap-2 justify-end">
            <p className="text-[10px] font-black text-slate-800 dark:text-emerald-400 uppercase tracking-widest">Daily Sync</p>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-500 translate-x-[-4px] opacity-0 group-hover/event:translate-x-0 group-hover/event:opacity-100 transition-all duration-500" />
          </div>
        </div>
        <div className="w-11 h-11 bg-slate-50 dark:bg-white/5 rounded-[1rem] flex items-center justify-center border border-slate-200 dark:border-white/10 group-hover/event:border-emerald-500/30 group-hover/event:shadow-lg transition-all duration-500">
          <Calendar className="w-5.5 h-5.5 text-slate-400 group-hover/event:text-emerald-500 transition-colors" />
        </div>
      </button>
    </div>
  );
}

export default Clock;
