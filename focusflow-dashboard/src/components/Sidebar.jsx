import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Target, 
  StickyNote, 
  Settings, 
  LogOut, 
  Moon, 
  Sun,
  ShieldCheck,
  Zap,
  ChevronRight,
  ChevronLeft,
  Menu,
  X
} from 'lucide-react';

function Sidebar({ darkMode, setDarkMode, setRoute, activeTab, setActiveTab, isOpen, setIsOpen }) {
  const menuItems = [
    { id: 'Dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'Tasks', icon: CheckSquare, label: 'Task List' },
    { id: 'Goals', icon: Target, label: 'Achievements' },
    { id: 'Notes', icon: StickyNote, label: 'Workspace' },
    { id: 'Settings', icon: Settings, label: 'Preferences' },
  ];

  return (
    <motion.div 
      initial={false}
      animate={{ 
        width: isOpen ? 320 : 100,
        x: isOpen ? 0 : (window.innerWidth < 768 ? -320 : 0),
        padding: isOpen ? 32 : 16
      }}
      className={`
        bg-[#020617] text-white flex flex-col h-screen transition-all duration-500 z-30 
        fixed md:relative border-r border-emerald-900/20 shadow-[20px_0_50px_rgba(0,0,0,0.2)]
      `}
    >
      {/* Brand */}
      <div className={`flex items-center ${isOpen ? 'justify-between' : 'justify-center'} mb-12`}>
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-12 h-12 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-600/40 rotate-3"
          >
            <Zap className="w-7 h-7 text-white fill-white/20" />
          </motion.div>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-2xl font-black tracking-tighter whitespace-nowrap bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent">
                FocusFlow
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-widest">Active Session</span>
              </div>
            </motion.div>
          )}
        </div>
        {isOpen && (
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors md:hidden"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-4 top-24 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center border-4 border-[#020617] hover:scale-110 transition-transform shadow-xl z-50"
      >
        {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        {isOpen && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-4 ml-2"
          >
            Main Menu
          </motion.p>
        )}
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              nav-item group relative
              ${activeTab === item.id ? 'nav-item-active' : 'nav-item-inactive'}
              ${!isOpen && 'justify-center px-0'}
            `}
            title={!isOpen ? item.label : ""}
          >
            <item.icon className={`w-5 h-5 transition-all duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110 group-hover:text-emerald-500'}`} />
            
            {isOpen && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-bold text-sm tracking-tight"
              >
                {item.label}
              </motion.span>
            )}

            {activeTab === item.id && isOpen && (
              <motion.div 
                layoutId="active-pill"
                className="absolute left-0 w-1 h-8 bg-white rounded-r-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            {!isOpen && activeTab === item.id && (
              <motion.div 
                layoutId="active-pill-small"
                className="absolute right-0 w-1 h-8 bg-emerald-500 rounded-l-full"
              />
            )}

            {isOpen && activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
          </div>
        ))}
      </nav>

      {/* User & Actions */}
      <div className={`pt-8 border-t border-emerald-900/20 space-y-4 ${!isOpen && 'flex flex-col items-center'}`}>
        <div className={`flex items-center gap-4 p-4 rounded-2xl bg-emerald-900/10 border border-emerald-900/20 ${!isOpen && 'p-2'}`}>
          <div className="w-10 h-10 min-w-[40px] rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-black text-white shadow-lg">
            S
          </div>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="overflow-hidden"
            >
              <p className="text-sm font-bold text-white truncate">Sai Sravan</p>
              <p className="text-[10px] font-medium text-emerald-500/60 truncate italic">Pro Member</p>
            </motion.div>
          )}
        </div>

        <div className={`grid ${isOpen ? 'grid-cols-2' : 'grid-cols-1'} gap-3 w-full`}>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-900 border border-white/5 hover:border-emerald-500/30 transition-all group"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400 mb-1" /> : <Moon className="w-5 h-5 text-indigo-400 mb-1" />}
            {isOpen && <span className="text-[10px] font-bold text-slate-500 group-hover:text-white uppercase tracking-tighter">{darkMode ? 'Light' : 'Dark'}</span>}
          </button>

          <button 
            onClick={() => setRoute && setRoute('login')}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-900 border border-white/5 hover:border-red-500/30 transition-all group"
          >
            <LogOut className="w-5 h-5 text-red-500 mb-1" />
            {isOpen && <span className="text-[10px] font-bold text-slate-500 group-hover:text-white uppercase tracking-tighter">Logout</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default Sidebar;
