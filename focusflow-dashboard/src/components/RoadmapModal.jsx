import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Rocket, Star, ChevronRight, Zap } from 'lucide-react';

function RoadmapModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const roadmapItems = [
    { title: "Smart Scheduling", date: "Q3 2026", status: "In Progress", desc: "AI-powered task prioritization based on your focus cycles." },
    { title: "Team Collaboration", date: "Q4 2026", status: "Planned", desc: "Share goals and notes with your team in real-time." },
    { title: "Custom Analytics", date: "Q1 2027", status: "Research", desc: "Deep dive into your productivity trends over months." },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl glass-card bg-[#0f172a] p-8 md:p-12 overflow-hidden"
        >
          {/* Decorative background */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-600/10 rounded-full blur-[80px]" />
          
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                <Rocket className="w-8 h-8 text-emerald-500" />
              </div>
              <div>
                <h2 className="text-3xl font-black tracking-tighter text-white">Project Roadmap</h2>
                <p className="text-emerald-500/60 text-xs font-bold uppercase tracking-widest mt-1">Detailed Vision for 2026</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 hover:bg-white/5 rounded-2xl text-slate-400 hover:text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6 relative z-10">
            {roadmapItems.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-white/5 border border-white/5 rounded-[2rem] hover:border-emerald-500/30 transition-all group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-500 px-2 py-0.5 rounded-lg border border-emerald-500/20 uppercase tracking-tighter">
                      {item.status}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                  </div>
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{item.date}</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0f172a] bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p className="text-xs font-bold text-slate-500">Joined by 1.2k developers</p>
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-900/30 transition-all active:scale-95 flex items-center gap-2">
              <Zap className="w-4 h-4 fill-white" />
              Support Project
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default RoadmapModal;
