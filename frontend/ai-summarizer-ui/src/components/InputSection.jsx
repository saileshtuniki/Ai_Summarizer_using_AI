import React, { useState } from 'react';
import { Type, Link as LinkIcon, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InputSection = ({ onSummarize, isLoading }) => {
  const [activeTab, setActiveTab] = useState('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [length, setLength] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'text' && text.trim()) {
      onSummarize({ type: 'text', content: text, length });
    } else if (activeTab === 'url' && url.trim()) {
      onSummarize({ type: 'url', content: url, length });
    }
  };

  return (
    <div className="w-full max-w-4xl glass p-8 rounded-3xl space-y-6">
      {/* Tab Switcher */}
      <div className="flex p-1 bg-slate-900/50 rounded-2xl w-fit mx-auto border border-slate-700/50">
        <button
          onClick={() => setActiveTab('text')}
          className={`px-8 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 font-medium ${
            activeTab === 'text' 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          <Type size={18} />
          Paste Text
        </button>
        <button
          onClick={() => setActiveTab('url')}
          className={`px-8 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 font-medium ${
            activeTab === 'url' 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
              : 'text-slate-400 hover:text-slate-400 hover:text-slate-300'
          }`}
        >
          <LinkIcon size={18} />
          Paste URL
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="text"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <textarea
                className="input-field min-h-[220px] resize-none text-lg p-6 bg-slate-900/40"
                placeholder="Paste your content here (articles, documents, emails...)"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="url"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <div className="relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="url"
                  className="input-field pl-12 py-4 text-lg"
                  placeholder="https://example.com/article-url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <p className="mt-3 text-slate-500 text-sm italic px-1">
                We'll extract the main content and summarize it for you.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4 border-t border-slate-700/50">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-400">Summary Length:</span>
            <div className="flex p-1 bg-slate-900/50 border border-slate-700/50 rounded-xl">
              {['short', 'medium', 'long'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLength(l)}
                  className={`px-5 py-1.5 rounded-lg text-sm capitalize transition-all ${
                    length === l 
                      ? 'bg-slate-700 text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || (activeTab === 'text' ? !text.trim() : !url.trim())}
            className="btn-primary w-full md:w-auto min-w-[200px] !py-4 shadow-purple-600/30"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Summarizing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Summarize Content
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputSection;
