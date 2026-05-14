import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Plus, Trash2, CheckCircle2, Circle, Search, Filter, CheckSquare, Calendar, Flag, Tag as TagIcon, MoreHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function TaskManager() {
  const { tasks, setTasks } = useApp();
  const [task, setTask] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState('All');

  const addTask = (e) => {
    if (e) e.preventDefault();
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      priority: 'Medium',
      tag: 'Work',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: 'Today'
    };

    setTasks([newTask, ...tasks]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(prev => 
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All' || 
                         (activeFilter === 'Active' && !t.completed) || 
                         (activeFilter === 'Completed' && t.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="glass-card dark:glass-card-dark p-10 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[150px] -z-10 group-hover:bg-emerald-500/15 transition-all duration-700" />
      
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 mb-12">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-800 dark:text-white">Active Missions</h2>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-lg uppercase tracking-widest border border-emerald-500/20">
              {tasks.filter(t => !t.completed).length} Pending
            </span>
            <span className="text-[10px] font-black bg-slate-100 dark:bg-white/5 text-slate-500 px-3 py-1 rounded-lg uppercase tracking-widest border border-slate-200 dark:border-white/10">
              {tasks.length} Total
            </span>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex bg-slate-100 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10">
            {['All', 'Active', 'Completed'].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeFilter === filter ? 'bg-white dark:bg-[#0f172a] text-emerald-600 dark:text-emerald-400 shadow-xl shadow-emerald-900/20' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {filter}
              </button>
            ))}
          </div>
          
          <div className="relative group flex-1 md:flex-none">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-emerald-500" />
            <input 
              type="text" 
              placeholder="Filter tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-6 py-4 bg-white dark:bg-[#0f172a]/40 border border-slate-200 dark:border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all w-full md:w-64 text-slate-900 dark:text-white font-medium"
            />
          </div>
        </div>
      </div>

      <form onSubmit={addTask} className="relative mb-12">
        <input
          type="text"
          placeholder="What's your next mission?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full p-6 pl-8 pr-44 bg-white dark:bg-[#0f172a]/60 border border-emerald-500/10 dark:border-white/5 rounded-3xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 transition-all text-xl font-bold shadow-2xl shadow-emerald-900/[0.05] placeholder:text-slate-400 text-slate-900 dark:text-white"
        />
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addTask} 
          className="absolute right-2 top-2 bottom-2 bg-gradient-to-tr from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white px-10 rounded-2xl transition-all duration-300 shadow-2xl shadow-emerald-900/30 flex items-center gap-3 font-black text-xs uppercase tracking-[0.2em]"
        >
          <Plus className="w-5 h-5" />
          <span>Deploy</span>
        </motion.button>
      </form>

      <div className="space-y-4 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.01, x: 5 }}
                className={`
                  group flex items-center gap-6 p-6 rounded-[2rem] border transition-all duration-500
                  ${t.completed 
                    ? 'bg-slate-50/50 dark:bg-white/2 border-slate-200 dark:border-white/5 opacity-60' 
                    : 'bg-white dark:bg-[#0f172a]/40 border-slate-100 dark:border-white/5 shadow-xl shadow-emerald-900/[0.02] hover:border-emerald-500/30 hover:shadow-emerald-900/[0.08]'}
                `}
              >
                <button 
                  onClick={() => toggleTask(t.id)}
                  className={`transition-all duration-300 transform active:scale-150 ${t.completed ? 'text-emerald-500' : 'text-slate-200 group-hover:text-emerald-400'}`}
                >
                  {t.completed ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
                </button>

                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <span className={`text-lg font-black tracking-tight transition-all duration-500 ${t.completed ? "line-through text-slate-400" : "text-slate-800 dark:text-white"}`}>
                      {t.text}
                    </span>
                    {!t.completed && (
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase tracking-widest border border-emerald-500/10">
                          <Flag className="w-3 h-3" /> {t.priority || 'Medium'}
                        </span>
                        <span className="flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-500 text-[9px] font-black uppercase tracking-widest border border-slate-200 dark:border-white/5">
                          <TagIcon className="w-3 h-3" /> {t.tag || 'Work'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-5 mt-2 opacity-60">
                    <span className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.15em]">
                      <Calendar className="w-3.5 h-3.5" /> {t.date || 'Today'}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-white/10" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.15em]">{t.timestamp || 'Just now'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="p-4 text-slate-200 hover:text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all duration-300 md:opacity-0 md:group-hover:opacity-100"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button className="p-4 text-slate-200 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-2xl transition-all duration-300 md:opacity-0 md:group-hover:opacity-100">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-40 text-center"
            >
              <div className="w-32 h-32 bg-emerald-500/5 rounded-[2.5rem] flex items-center justify-center mb-8 border border-emerald-500/10 rotate-12">
                <CheckSquare className="w-14 h-14 text-emerald-500/20" />
              </div>
              <h3 className="text-3xl font-black text-slate-400 dark:text-slate-600 tracking-tighter mb-3">All Clear!</h3>
              <p className="text-sm text-slate-500 max-w-xs font-bold uppercase tracking-widest opacity-60">Your mission list is empty.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default TaskManager;
