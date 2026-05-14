import React, { useState } from 'react';
import { Target, Mail, Lock, ArrowRight, ShieldCheck, Zap, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Login({ setRoute }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    if (setRoute) setRoute('dashboard');
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#020617] overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] animate-pulse-soft" />
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[150px] animate-pulse-soft" />
      
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-xl p-6 relative z-10"
      >
        <div className="glass-card p-12 md:p-16 border-emerald-500/10 bg-[#0f172a]/40 shadow-[0_0_100px_rgba(16,185,129,0.05)]">
          <div className="flex flex-col items-center mb-12 text-center">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 3 }}
              transition={{ repeat: Infinity, duration: 4, repeatType: "reverse" }}
              className="w-24 h-24 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-emerald-600/40 mb-8"
            >
              <Zap className="w-12 h-12 text-white fill-white/10" />
            </motion.div>
            <h1 className="text-5xl font-black tracking-tighter text-white mb-3">
              FocusFlow <span className="text-emerald-500 text-6xl">.</span>
            </h1>
            <p className="text-slate-500 font-bold tracking-tight text-lg max-w-sm">
              Your intelligent workspace for <span className="text-white">peak productivity</span>.
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleLogin}>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Identity</label>
              <div className="relative group">
                <Mail className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-emerald-500/5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-white font-bold placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center px-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Access Key</label>
                <a href="#" className="text-[10px] font-black text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-[0.2em]">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (e.target.value.length >= 6) setError("");
                  }}
                  className={`w-full pl-14 pr-6 py-5 bg-white/5 border rounded-3xl focus:outline-none focus:ring-2 transition-all text-white font-bold placeholder:text-slate-600 ${error ? 'border-red-500/50 focus:ring-red-500/30' : 'border-emerald-500/5 focus:ring-emerald-500/30'}`}
                />
              </div>
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-red-400 text-[10px] font-bold uppercase tracking-widest ml-2"
                  >
                    <AlertCircle className="w-3 h-3" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              type="submit"
              className={`w-full py-6 rounded-3xl transition-all duration-300 shadow-2xl active:scale-[0.98] flex items-center justify-center gap-4 font-black text-xl tracking-tighter ${password.length >= 6 ? 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white shadow-emerald-900/40' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
            >
              Enter Dashboard
              <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-500/50" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Biometric Login Enabled</span>
            </div>
            <p className="text-slate-500 text-sm font-bold">
              New to FocusFlow? <a href="#" onClick={() => setRoute('signup')} className="text-emerald-500 hover:text-emerald-400 transition-colors">Create Account</a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
