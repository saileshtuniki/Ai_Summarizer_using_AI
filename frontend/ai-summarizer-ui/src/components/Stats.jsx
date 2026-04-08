import React from 'react';
import { TrendingUp, Clock, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const StatsCard = ({ icon: Icon, label, value, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-5 rounded-2xl flex-1 min-w-[200px] border-b-2"
    style={{ borderBottomColor: color }}
  >
    <div className={`p-3 rounded-xl w-fit mb-3 bg-slate-800/80`} style={{ color }}>
      <Icon size={24} />
    </div>
    <div className="space-y-1">
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <h4 className="text-2xl font-bold text-white">{value}</h4>
    </div>
  </motion.div>
);

const Stats = ({ summaryCount = 0 }) => {
  return (
    <div className="flex flex-wrap gap-4 w-full">
      <StatsCard 
        icon={TrendingUp} 
        label="Total Summaries" 
        value={summaryCount} 
        color="#a855f7" 
      />
      <StatsCard 
        icon={Clock} 
        label="Time Saved" 
        value={`${summaryCount * 5}m`} 
        color="#3b82f6" 
      />
      <StatsCard 
        icon={Zap} 
        label="Efficiency Boost" 
        value="12x" 
        color="#f43f5e" 
      />
      <StatsCard 
        icon={Target} 
        label="Accuracy Level" 
        value="98.5%" 
        color="#10b981" 
      />
    </div>
  );
};

export default Stats;
