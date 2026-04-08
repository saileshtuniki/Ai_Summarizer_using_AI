import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Shield, Zap, Layout } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="glass p-8 rounded-3xl space-y-4 border-b-4 border-b-purple-500/20"
  >
    <div className="bg-purple-500/10 p-3 rounded-2xl w-fit text-purple-400">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold text-white">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 space-y-32">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center space-y-8 relative">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4"
        >
          <Sparkles size={16} />
          Powered by Gemini AI
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tight text-white leading-tight"
        >
          Read Less, <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-500 to-emerald-400">
            Understand More.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-xl text-slate-400 leading-relaxed"
        >
          Transform long articles and complex text into clear, concise summaries in seconds. 
          Focus on what matters with our state-of-the-art AI summarizer.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
        >
          <Link to="/register" className="btn-primary !px-10 !py-5 text-lg group">
            Start Summarizing 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/login" className="btn-secondary !px-10 !py-5 text-lg">
            View Demo
          </Link>
        </motion.div>

        {/* Floating Shapes */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10"></div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={Zap} 
          title="Instant Summaries" 
          desc="Get powerful insights from any text or URL in under 3 seconds using Google's Gemini Pro."
        />
        <FeatureCard 
          icon={Shield} 
          title="Secure & Private" 
          desc="Your data is encrypted and never shared. We prioritize your privacy above all else."
        />
        <FeatureCard 
          icon={Layout} 
          title="Custom Lengths" 
          desc="Whether you want a quick TL;DR or a detailed overview, we've got you covered."
        />
      </section>

      {/* Trust Section */}
      <section className="max-w-4xl mx-auto glass p-12 rounded-[40px] text-center space-y-8">
        <h2 className="text-4xl font-bold text-white">Join 10,000+ happy readers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
           {[1, 2, 3, 4].map((i) => (
             <div key={i} className="flex flex-col items-center gap-2">
               <div className="h-12 w-12 rounded-full bg-slate-800 animate-pulse"></div>
               <div className="h-4 w-20 bg-slate-800 rounded animate-pulse"></div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
