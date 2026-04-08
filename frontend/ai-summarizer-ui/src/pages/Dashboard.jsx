import React, { useState, useEffect } from 'react';
import { Sparkles, History as HistoryIcon, LayoutDashboard, Search, Filter, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import InputSection from '../components/InputSection';
import SummaryCard from '../components/SummaryCard';
import HistoryItem from '../components/HistoryItem';
import Stats from '../components/Stats';
import { summarizeText, summarizeUrl, fetchHistory } from '../api/summarize';

const Dashboard = () => {
  const [currentSummary, setCurrentSummary] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setIsHistoryLoading(true);
    try {
      const data = await fetchHistory();
      setHistory(data.results || []);
      setTotalCount(data.total || 0);
    } catch (err) {
      console.error('Failed to load history', err);
    } finally {
      setIsHistoryLoading(false);
    }
  };

  const handleSummarize = async ({ type, content, length }) => {
    setIsLoading(true);
    setError(null);
    try {
      let data;
      if (type === 'text') {
        data = await summarizeText(content, length);
      } else {
        data = await summarizeUrl(content, length);
      }
      setCurrentSummary(data);
      loadHistory(); // Refresh history
      // Scroll to summary
      setTimeout(() => {
        document.getElementById('summary-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold uppercase tracking-wider text-sm">
            <LayoutDashboard size={16} />
            My Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Hello! Let's simplify <br /> some content.
          </h1>
        </div>
        <div className="hidden md:block">
           <Stats summaryCount={totalCount} />
        </div>
      </header>

      {/* Main Input */}
      <section className="space-y-6">
        <InputSection onSummarize={handleSummarize} isLoading={isLoading} />
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-center"
          >
            {error}
          </motion.div>
        )}
      </section>

      {/* Results and History Grid */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left Col: Result */}
        <div className="lg:col-span-2 space-y-8 h-full">
          <AnimatePresence>
            {currentSummary ? (
              <div id="summary-result">
                <SummaryCard summary={currentSummary} />
              </div>
            ) : (
              <div className="glass p-20 rounded-[40px] flex flex-col items-center justify-center text-center space-y-4 border-dashed">
                <div className="bg-slate-800/50 p-6 rounded-full text-slate-600">
                  <Sparkles size={48} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-400">Ready to summarize</h3>
                  <p className="text-slate-500 max-w-xs">
                    Paste some text or a link above to see the magic happen.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
          
          {/* Mobile Stats */}
          <div className="md:hidden">
            <Stats summaryCount={totalCount} />
          </div>
        </div>

        {/* Right Col: History */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <HistoryIcon size={20} className="text-purple-400" />
              Recent History
            </h3>
            <button 
              onClick={loadHistory}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
              title="Refresh history"
            >
              <RefreshCw size={16} />
            </button>
          </div>

          <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
            {isHistoryLoading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="glass p-6 rounded-2xl animate-pulse space-y-3">
                  <div className="h-4 w-24 bg-slate-800 rounded"></div>
                  <div className="h-4 w-full bg-slate-800 rounded"></div>
                  <div className="h-3 w-3/4 bg-slate-800 rounded"></div>
                </div>
              ))
            ) : history.length > 0 ? (
              history.map((item) => (
                <HistoryItem 
                  key={item.id} 
                  item={item} 
                  onClick={(item) => {
                    setCurrentSummary(item);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                />
              ))
            ) : (
              <div className="text-center py-12 glass rounded-3xl space-y-3 border-dashed">
                <p className="text-slate-500 text-sm">No summaries yet.</p>
                <div className="text-xs text-slate-600 px-8 italic">
                  Your recent activity will appear here once you start summarizing.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
