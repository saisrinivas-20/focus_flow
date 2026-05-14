import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Zap, AlertCircle, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Signup({ setRoute }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    // Simulate signup
    if (setRoute) setRoute('dashboard');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#020617] overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] animate-pulse-soft" />
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[150px] animate-pulse-soft" />
      
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl p-6 relative z-10"
      >
        <div className="glass-card p-12 md:p-16 border-emerald-500/10 bg-[#0f172a]/40 shadow-2xl">
          <div className="flex flex-col items-center mb-12 text-center">
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="w-20 h-20 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-600/40 mb-6"
            >
              <Zap className="w-10 h-10 text-white fill-white/10" />
            </motion.div>
            <h1 className="text-4xl font-black tracking-tighter text-white mb-2">
              Join FocusFlow <span className="text-emerald-500">.</span>
            </h1>
            <p className="text-slate-500 font-bold tracking-tight text-sm uppercase tracking-[0.3em]">
              Initialize your elite workspace
            </p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSignup}>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Full Name</label>
              <div className="relative group">
                <User className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-emerald-500/5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-white font-bold placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Email Address</label>
              <div className="relative group">
                <Mail className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-emerald-500/5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-white font-bold placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Access Key</label>
              <div className="relative group">
                <Lock className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-emerald-500/5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-white font-bold placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Confirm Key</label>
              <div className="relative group">
                <Lock className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-emerald-500" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-emerald-500/5 rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all text-white font-bold placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-red-400 text-[10px] font-black uppercase tracking-widest mb-6 ml-2"
                  >
                    <AlertCircle className="w-3 h-3" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                type="submit"
                className="w-full py-6 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white rounded-3xl shadow-2xl shadow-emerald-900/40 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-4 font-black text-xl tracking-tighter"
              >
                Create Elite Account
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </form>

          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-500/50" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-center">Military-grade encryption enabled</span>
            </div>
            <p className="text-slate-500 text-sm font-bold">
              Already have an account? <a href="#" onClick={() => setRoute('login')} className="text-emerald-500 hover:text-emerald-400 transition-colors">Login Here</a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;
