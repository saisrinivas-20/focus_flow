import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Bell, Clock, Users, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

function QuickActionModal({ isOpen, onClose, type }) {
  if (!isOpen) return null;

  const scheduleData = [
    { time: "09:00 AM", event: "Morning Sync", team: "Engineering", status: "Done" },
    { time: "11:00 AM", event: "Product Review", team: "Design", status: "Ongoing" },
    { time: "02:00 PM", event: "Client Call", team: "Sales", status: "Upcoming" },
    { time: "04:30 PM", event: "Daily Wrap-up", team: "General", status: "Upcoming" },
  ];

  const notifications = [
    { id: 1, title: "Meeting Reminder", desc: "Daily Sync starts in 15 minutes", time: "5m ago", type: "alert" },
    { id: 2, title: "Task Completed", desc: "You finished 'React Overhaul'", time: "1h ago", type: "success" },
    { id: 3, title: "Goal Milestone", desc: "You've hit 80% of your weekly goal", time: "3h ago", type: "goal" },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020617]/90 backdrop-blur-xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl glass-card bg-[#0f172a] p-8 md:p-12 overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.1)]"
        >
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-inner">
                {type === 'schedule' ? (
                  <Calendar className="w-8 h-8 text-emerald-500" />
                ) : (
                  <Bell className="w-8 h-8 text-emerald-500" />
                )}
              </div>
              <div>
                <h2 className="text-3xl font-black tracking-tighter text-white">
                  {type === 'schedule' ? 'Daily Schedule' : 'Notifications'}
                </h2>
                <p className="text-emerald-500/60 text-[10px] font-black uppercase tracking-[0.3em] mt-1">
                  {type === 'schedule' ? 'Timeline View' : 'Recent Activity'}
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all border border-white/5"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/5 bg-white/2 shadow-2xl">
            {type === 'schedule' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-emerald-500/5">
                      <th className="px-6 py-5 text-[10px] font-black text-emerald-500 uppercase tracking-widest border-b border-white/5">Time</th>
                      <th className="px-6 py-5 text-[10px] font-black text-emerald-500 uppercase tracking-widest border-b border-white/5">Session</th>
                      <th className="px-6 py-5 text-[10px] font-black text-emerald-500 uppercase tracking-widest border-b border-white/5">Team</th>
                      <th className="px-6 py-5 text-[10px] font-black text-emerald-500 uppercase tracking-widest border-b border-white/5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {scheduleData.map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-2">
                             <Clock className="w-3.5 h-3.5 text-slate-500" />
                             <span className="text-sm font-bold text-slate-300">{row.time}</span>
                           </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{row.event}</span>
                        </td>
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-emerald-500/40" />
                             <span className="text-xs font-medium text-slate-400">{row.team}</span>
                           </div>
                        </td>
                        <td className="px-6 py-5">
                           <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${
                             row.status === 'Done' ? 'bg-emerald-500/20 text-emerald-500' :
                             row.status === 'Ongoing' ? 'bg-amber-500/20 text-amber-500 animate-pulse' :
                             'bg-slate-800 text-slate-500'
                           }`}>
                             {row.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="divide-y divide-white/5 p-2">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-6 hover:bg-white/5 transition-all cursor-pointer rounded-2xl group">
                    <div className="flex items-start gap-5">
                      <div className={`p-3 rounded-xl border ${
                        notif.type === 'alert' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                        notif.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                        'bg-blue-500/10 border-blue-500/20 text-blue-500'
                      }`}>
                        {notif.type === 'alert' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-white group-hover:text-emerald-400 transition-colors">{notif.title}</h4>
                          <span className="text-[10px] font-black text-slate-500 uppercase">{notif.time}</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">{notif.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 flex justify-center relative z-10">
            <button className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] hover:text-emerald-400 transition-colors flex items-center gap-2">
              View All Activity <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default QuickActionModal;
