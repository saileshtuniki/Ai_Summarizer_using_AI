import React from 'react';
import { Copy, Share2, Printer, Sparkles, Clock, FileText, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const SummaryCard = ({ summary }) => {
  if (!summary) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(summary.summary);
    // You could add a toast here
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl glass p-8 rounded-3xl space-y-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Sparkles size={120} className="text-purple-500" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400">
            {summary.input_type === 'text' ? <FileText size={20} /> : <Globe size={20} />}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Your AI Summary</h3>
            <p className="text-slate-500 text-sm flex items-center gap-2">
               <Clock size={14} />
               Generated just now
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={copyToClipboard}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-slate-400 hover:text-white"
            title="Copy to clipboard"
          >
            <Copy size={18} />
          </button>
          <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-slate-400 hover:text-white" title="Share summary">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="prose prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-slate-300">
            {summary.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/5 px-1">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Word Count</span>
          <p className="text-white font-medium">{summary.word_count || summary.summary.split(' ').length} words</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Original Size</span>
          <p className="text-white font-medium">{Math.round(summary.original_length / 1000)} KB</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Target Level</span>
          <p className="text-purple-400 font-bold capitalize">{summary.summary_length}</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Saved Time</span>
          <p className="text-emerald-400 font-bold">~{Math.ceil(summary.original_length / 1000)} mins read</p>
        </div>
      </div>
    </motion.div>
  );
};

export default SummaryCard;
