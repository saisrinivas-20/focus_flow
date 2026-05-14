import React, { useState } from 'react';
import { useApp } from "../context/AppContext";
import Clock from "./Clock";
import { Menu, Bell, Search, Settings2, Command, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Header({ toggleSidebar, setActiveTab, openSchedule }) {
  const { tasks, notifications, setNotifications, user } = useApp();
  const [searchValue, setSearchValue] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const executeSearch = (term) => {
    const query = term.toLowerCase().trim();
    if (!query) return;

    const routes = {
      task: 'Tasks', todo: 'Tasks', list: 'Tasks',
      note: 'Notes', work: 'Notes', write: 'Notes',
      goal: 'Goals', achieve: 'Goals', target: 'Goals',
      dash: 'Dashboard', over: 'Dashboard', home: 'Dashboard',
      set: 'Settings', pref: 'Settings', config: 'Settings'
    };

    const targetRoute = Object.keys(routes).find(key => query.includes(key));
    if (targetRoute) {
      setActiveTab(routes[targetRoute]);
    } else if (tasks.some(t => t.text.toLowerCase().includes(query))) {
      setActiveTab('Tasks');
    }
    
    setSearchValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') executeSearch(searchValue);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 relative z-20">
      <div className="flex items-center gap-6">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleSidebar} 
          className="p-3 bg-white dark:bg-[#0f172a]/60 border border-emerald-100 dark:border-white/5 rounded-2xl hover:border-emerald-500/50 transition-all duration-300 group shadow-sm"
        >
          <Menu className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
        </motion.button>

        <div>
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent">
            Hello, {user.name.split(' ')[0]} <span className="animate-pulse text-emerald-500">👋</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm tracking-tight flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            Your focus level is at <span className="text-emerald-600 dark:text-emerald-400">85%</span> today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden xl:block group">
          <button 
            onClick={() => executeSearch(searchValue)}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors z-10"
          >
            <Search className="w-4 h-4" />
          </button>
          <input 
            type="text" 
            placeholder="Search pages or tasks..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-12 pr-12 py-4 bg-white dark:bg-[#0f172a]/60 border border-emerald-100 dark:border-white/5 rounded-[1.25rem] text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all w-80 text-slate-900 dark:text-white shadow-sm group-hover:shadow-md font-medium"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 opacity-50">
            <Command className="w-3 h-3 text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">K</span>
          </div>
          {searchValue && (
            <button 
              onClick={() => setSearchValue("")}
              className="absolute right-14 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Clock openSchedule={openSchedule} />
          <div className="flex items-center gap-2 relative">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={`relative p-3.5 ${isNotificationsOpen ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-[#0f172a]/60 text-slate-600 dark:text-slate-400'} border border-emerald-100 dark:border-white/5 rounded-2xl transition-all shadow-sm group`}
            >
              <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              {notifications.some(n => !n.read) && (
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 border-2 border-white dark:border-[#020617] rounded-full" />
              )}
            </motion.button>

            <AnimatePresence>
              {isNotificationsOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-4 w-80 glass-card dark:glass-card-dark p-6 shadow-2xl border-emerald-500/20 z-50"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-sm font-black uppercase tracking-widest">Notifications</h4>
                    <button 
                      onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
                      className="text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {notifications.length === 0 ? (
                      <p className="text-center text-xs text-slate-500 py-4 font-bold">No notifications</p>
                    ) : (
                      notifications.map(notification => (
                        <div key={notification.id} className={`p-4 rounded-xl border transition-all ${notification.read ? 'bg-slate-50/50 dark:bg-white/5 border-transparent' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
                          <div className="flex justify-between items-start mb-1">
                            <p className="text-xs font-black tracking-tight">{notification.title}</p>
                            <span className="text-[8px] font-bold text-slate-400">{notification.time}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{notification.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3.5 bg-white dark:bg-[#0f172a]/60 border border-emerald-100 dark:border-white/5 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all shadow-sm"
            >
              <Settings2 className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
