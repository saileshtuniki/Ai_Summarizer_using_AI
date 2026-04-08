import React from 'react';
import { FileText, Globe, ExternalLink, Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HistoryItem = ({ item, onClick }) => {
  const date = new Date(item.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.01 }}
      onClick={() => onClick(item)}
      className="glass glass-hover p-5 rounded-2xl cursor-pointer group flex items-start gap-4 border-l-4 border-l-transparent hover:border-l-purple-500"
    >
      <div className="bg-slate-800/80 p-3 rounded-xl text-slate-400 group-hover:text-purple-400 transition-colors">
        {item.input_type === 'text' ? <FileText size={20} /> : <Globe size={20} />}
      </div>
      
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-tighter">
            {item.input_type} summarization
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar size={12} />
            {date}
          </div>
        </div>
        
        <h4 className="text-white font-semibold truncate pr-4">
          {item.summary.substring(0, 80)}...
        </h4>
        
        {item.source_url && (
          <div className="flex items-center gap-1 text-xs text-purple-400/80">
            <ExternalLink size={12} />
            <span className="truncate max-w-[250px]">{item.source_url}</span>
          </div>
        )}
      </div>

      <div className="self-center text-slate-600 group-hover:text-purple-500 transition-colors">
        <ChevronRight size={20} />
      </div>
    </motion.div>
  );
};

export default HistoryItem;
