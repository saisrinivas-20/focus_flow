import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data & Constants ---
const initialData = [
  { name: 'Mon', productivity: 4000, focus: 2400 },
  { name: 'Tue', productivity: 3000, focus: 1398 },
  { name: 'Wed', productivity: 2000, focus: 9800 },
  { name: 'Thu', productivity: 2780, focus: 3908 },
  { name: 'Fri', productivity: 1890, focus: 4800 },
  { name: 'Sat', productivity: 2390, focus: 3800 },
  { name: 'Sun', productivity: 3490, focus: 4300 },
];

const COLORS = {
  Completed: '#10b981',
  InProgress: '#3b82f6',
  Pending: '#f59e0b'
};

// --- Components ---

/**
 * Floating Background Particles for a futuristic feel
 */
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 400, 
            y: Math.random() * 400, 
            opacity: Math.random() * 0.5 
          }}
          animate={{ 
            x: [null, Math.random() * 400, Math.random() * 400],
            y: [null, Math.random() * 400, Math.random() * 400],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 10 + Math.random() * 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};

/**
 * Animated Number Counter
 */
const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = value;
    if (start === end) return;

    let totalDuration = 1000;
    let increment = (end - start) / (totalDuration / 16);
    
    let timer = setInterval(() => {
      start += increment;
      if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
        clearInterval(timer);
        setDisplayValue(end);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue}%</span>;
};

/**
 * Futuristic Live Donut Chart
 */
export const TaskCompletionPieChart = () => {
  const [taskData, setTaskData] = useState([
    { name: 'Completed', value: 45, color: COLORS.Completed },
    { name: 'In Progress', value: 30, color: COLORS.InProgress },
    { name: 'Pending', value: 25, color: COLORS.Pending },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaskData(prev => {
        const total = 100;
        let c = Math.max(20, Math.min(60, prev[0].value + (Math.random() * 10 - 5)));
        let i = Math.max(10, Math.min(40, prev[1].value + (Math.random() * 10 - 5)));
        let p = 100 - c - i;
        return [
          { ...prev[0], value: Math.round(c) },
          { ...prev[1], value: Math.round(i) },
          { ...prev[2], value: Math.round(p) }
        ];
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[350px] w-full flex flex-col items-center justify-center group">
      <FloatingParticles />
      
      {/* Center Percentage Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <span className="text-4xl font-black text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
            <AnimatedNumber value={taskData[0].value} />
          </span>
          <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-[0.3em] mt-1">Efficiency</span>
        </motion.div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <Pie
            data={taskData}
            innerRadius={85}
            outerRadius={110}
            paddingAngle={10}
            dataKey="value"
            stroke="none"
            filter="url(#glow)"
            animationBegin={0}
            animationDuration={1500}
            animationEasing="ease-out"
            className="cursor-pointer"
          >
            {taskData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                className="hover:opacity-80 transition-opacity"
              />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              border: '1px solid #ffffff10', 
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              fontSize: '12px',
              fontWeight: '900',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend / Labels */}
      <div className="grid grid-cols-3 gap-6 w-full mt-6 relative z-10">
        {taskData.map((item) => (
          <motion.div 
            key={item.name}
            whileHover={{ y: -5, scale: 1.05 }}
            className="flex flex-col items-center p-3 rounded-2xl bg-white/2 border border-white/5 backdrop-blur-md"
          >
            <div className={`w-2 h-2 rounded-full mb-2 shadow-[0_0_10px_currentColor]`} style={{ color: item.color, backgroundColor: item.color }} />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">{item.name}</span>
            <span className="text-sm font-black text-white">{item.value}%</span>
            {item.name === 'Pending' && (
              <span className="text-[8px] font-black text-amber-500 uppercase mt-1 animate-pulse">Critical</span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/**
 * Enhanced Productivity Area Chart
 */
export const ProductivityAreaChart = () => {
  const [chartData, setChartData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prevData => {
        return prevData.map(item => ({
          ...item,
          productivity: Math.max(1000, item.productivity + (Math.random() * 600 - 300))
        }));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[300px] w-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorProductivity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <filter id="neonShadow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#ffffff08" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800, letterSpacing: '1px' }} 
          />
          <YAxis hide />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              border: '1px solid #ffffff10', 
              borderRadius: '16px',
              fontSize: '12px'
            }} 
          />
          <Area 
            type="monotone" 
            dataKey="productivity" 
            stroke="#10b981" 
            strokeWidth={4}
            fillOpacity={1} 
            fill="url(#colorProductivity)" 
            filter="url(#neonShadow)"
            animationDuration={2000}
            animationEasing="ease-in-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
