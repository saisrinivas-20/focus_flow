import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TaskManager from "../components/TaskManager";
import NotesWidget from "../components/NotesWidget";
import GoalsWidget from "../components/GoalsWidget";
import ProgressBar from "../components/ProgressBar";
import RoadmapModal from "../components/RoadmapModal";
import QuickActionModal from "../components/QuickActionModal";
import StatCard from "../components/StatCard";
import { ProductivityAreaChart, TaskCompletionPieChart } from "../components/ProductivityCharts";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Clock, CheckCircle, Target } from "lucide-react";

const FloatingParticles = () => {
  const particles = Array.from({ length: 20 });
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10 z-0">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight, 
            opacity: Math.random() * 0.5 
          }}
          animate={{ 
            x: [null, Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            y: [null, Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            opacity: [0.1, 0.4, 0.1]
          }}
          transition={{ 
            duration: 20 + Math.random() * 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};
const DynamicValue = ({ value, prefix = "", suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;
  
  useEffect(() => {
    if (isNaN(numericValue)) return;

    let start = 0;
    const end = numericValue;
    const duration = 1500;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setDisplayValue(end);
      } else {
        setDisplayValue(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <span>
      {prefix}
      {isNaN(numericValue) ? value : (numericValue % 1 === 0 ? Math.floor(displayValue) : displayValue.toFixed(1))}
      {suffix}
    </span>
  );
};

function Dashboard({ setRoute }) {
  const { darkMode, setDarkMode, tasks, setTasks } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);
  const [quickAction, setQuickAction] = useState({ open: false, type: 'schedule' });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, staggerChildren: 0.1 }
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden relative ${darkMode ? 'dark bg-[#020617] text-white' : 'bg-slate-50 text-slate-900'}`}>
      <FloatingParticles />
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden"
          />
        )}
      </AnimatePresence>

      <Sidebar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        setRoute={setRoute} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <Header 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
            setActiveTab={setActiveTab}
            tasks={tasks}
            openSchedule={() => setQuickAction({ open: true, type: 'schedule' })}
            openNotifications={() => setQuickAction({ open: true, type: 'notifications' })}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-7xl mx-auto"
            >
              {activeTab === 'Dashboard' && (
                <div className="space-y-10 pb-20">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard 
                      title="Daily Focus" 
                      value={<DynamicValue value="4.2h" suffix="h" />} 
                      icon={Clock} 
                      trend="+12%" 
                      color="emerald" 
                    />
                    <StatCard 
                      title="Task Mastery" 
                      value={<><DynamicValue value={String(tasks.filter(t => t.completed).length)} />/{tasks.length}</>} 
                      icon={CheckCircle} 
                      trend="+5%" 
                      color="blue" 
                    />
                    <StatCard 
                      title="Sprint Goal" 
                      value={<DynamicValue value="82%" suffix="%" />} 
                      icon={Target} 
                      trend="+18%" 
                      color="amber" 
                    />
                    <StatCard 
                      title="Peak Energy" 
                      value={<DynamicValue value="94%" suffix="%" />} 
                      icon={Zap} 
                      trend="+2%" 
                      color="rose" 
                    />
                  </div>

                  {/* Charts & Tasks Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                      <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card dark:glass-card-dark p-10"
                      >
                        <div className="flex items-center justify-between mb-8">
                          <div>
                            <h3 className="text-2xl font-black tracking-tighter">Productivity Pulse</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Weekly performance overview</p>
                          </div>
                          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Live Updates</span>
                          </div>
                        </div>
                        <ProductivityAreaChart />
                      </motion.div>
                      
                      <TaskManager tasks={tasks} setTasks={setTasks} />
                    </div>

                    <div className="space-y-10">
                      <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card dark:glass-card-dark p-10 overflow-hidden relative"
                      >
                         <div className="flex items-center justify-between mb-8 relative z-10">
                            <h3 className="text-xl font-black tracking-tighter uppercase italic">Status <span className="text-emerald-500">Matrix</span></h3>
                            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                               <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Neural Link</span>
                            </div>
                         </div>
                         <TaskCompletionPieChart />
                      </motion.div>

                      <ProgressBar tasks={tasks} />
                      <GoalsWidget openRoadmap={() => setIsRoadmapOpen(true)} />
                    </div>
                  </div>

                  <div className="mt-10">
                    <NotesWidget />
                  </div>
                </div>
              )}

              {activeTab === 'Tasks' && (
                <div className="max-w-3xl mx-auto">
                  <TaskManager tasks={tasks} setTasks={setTasks} />
                </div>
              )}

              {activeTab === 'Goals' && (
                <div className="max-w-3xl mx-auto">
                  <GoalsWidget openRoadmap={() => setIsRoadmapOpen(true)} />
                </div>
              )}

              {activeTab === 'Notes' && (
                <div className="max-w-4xl mx-auto">
                  <NotesWidget />
                </div>
              )}

              {activeTab === 'Settings' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className={`${darkMode ? 'glass-card' : 'glass-card-light'} p-10`}
                >
                  <h2 className="text-3xl font-bold mb-6">Settings</h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                      <div>
                        <p className="font-semibold text-lg">Appearance</p>
                        <p className="text-slate-400">Toggle between light and dark theme</p>
                      </div>
                      <button 
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-14 h-8 rounded-full transition-all duration-300 relative ${darkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
                      >
                        <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-all duration-300 ${darkMode ? 'left-7' : 'left-1'}`} />
                      </button>
                    </div>
                    {/* Add more settings here */}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <RoadmapModal isOpen={isRoadmapOpen} onClose={() => setIsRoadmapOpen(false)} />
      <QuickActionModal 
        isOpen={quickAction.open} 
        onClose={() => setQuickAction({ ...quickAction, open: false })} 
        type={quickAction.type} 
      />
    </div>
  );
}

export default Dashboard;
