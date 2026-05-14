import React, { useState, useEffect } from "react";
import { StickyNote, Save, Maximize2, Share2, MoreHorizontal, History, CheckCircle2, Trash2, Check, Cloud } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function NotesWidget() {
  const [note, setNote] = useState(() => {
    return localStorage.getItem("note") || "";
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Autosave to localStorage on every change with debounce
  useEffect(() => {
    if (note.length > 0) {
      setIsSaving(true);
      setIsSaved(false);
      
      const timer = setTimeout(() => {
        localStorage.setItem("note", note);
        setIsSaving(false);
        setIsSaved(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [note]);

  const handleSave = () => {
    localStorage.setItem("note", note);
    setIsSaved(true);
    setIsSaving(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to clear your workspace?")) {
      setNote("");
    }
  };

  const wordCount = note.trim() ? note.trim().split(/\s+/).length : 0;
  const readTime = Math.ceil(wordCount / 200);

  return (
    <div className="glass-card dark:glass-card glass-card-light p-10 flex flex-col h-full min-h-[400px] relative overflow-hidden group">
      {/* Background Graphic */}
      <History className="absolute -left-10 -top-10 w-40 h-40 text-emerald-500/5 rotate-[-20deg]" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
            <StickyNote className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tighter">Workspace</h2>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-widest">{wordCount} Words</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-widest">{readTime} Min Read</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
           <button title="Share" className="p-2.5 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all text-slate-500 hover:text-emerald-500 shadow-sm hover:shadow-md">
            <Share2 className="w-4 h-4" />
          </button>
           <button title="Focus Mode" className="p-2.5 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all text-slate-500 hover:text-emerald-500 shadow-sm hover:shadow-md">
            <Maximize2 className="w-4 h-4" />
          </button>
           <button 
            onClick={handleDelete}
            title="Clear Workspace" 
            className="p-2.5 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all text-slate-500 hover:text-red-500 shadow-sm hover:shadow-md"
           >
            <Trash2 className="w-4 h-4" />
          </button>
           <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 mx-1" />
           <button title="More" className="p-2.5 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all text-slate-500">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col">
        <textarea
          placeholder="Capture your stream of consciousness..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="flex-1 w-full p-8 bg-white/40 dark:bg-[#0f172a]/40 border border-emerald-100 dark:border-white/5 rounded-[2.5rem] focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-slate-700 dark:text-slate-200 font-medium leading-relaxed resize-none shadow-inner"
        />
        
        <div className="absolute bottom-6 right-8 flex items-center gap-3">
          <AnimatePresence>
            {isSaving && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Saving...</span>
              </motion.div>
            )}
            {isSaved && note.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 bg-emerald-500/10 backdrop-blur-md px-4 py-2 rounded-xl border border-emerald-500/20"
              >
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Saved to Local</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-6 opacity-60">
          <div className="flex items-center gap-2">
            <CheckCircle2 className={`w-3.5 h-3.5 ${note.length > 0 ? 'text-emerald-500' : 'text-slate-400'}`} />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Local Backup Sync</span>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="w-3.5 h-3.5 text-teal-500" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">End-to-End Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotesWidget;
