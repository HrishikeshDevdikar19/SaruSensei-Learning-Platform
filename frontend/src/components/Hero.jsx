import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Hero({ onStart }) {
  const [topic, setTopic] = useState('');
  const [reason, setReason] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic || !reason) return;
    
    setIsLoading(true);
    await onStart({ topic, reason, confidence });
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card w-full max-w-2xl p-8 md:p-12 rounded-3xl text-center relative overflow-hidden"
      >
        {/* Animated Background blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="text-7xl mb-6 relative z-10"
        >
          🐒
        </motion.div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600 relative z-10">
          Meet SaruSensei
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 relative z-10">
          Your personal, adaptive, and highly intelligent AI tutor.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md mx-auto relative z-10">
          <div className="text-left">
            <label className="block text-sm font-semibold mb-2 ml-1">What do you want to learn?</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Quantum Physics, React Hooks..." 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-semibold mb-2 ml-1">Why are you learning this?</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Just curious, preparing for an exam..." 
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-semibold mb-2 ml-1">Current Confidence: {confidence}/5</label>
            <input 
              type="range" 
              min="1" max="5" 
              className="w-full accent-primary-500"
              value={confidence}
              onChange={(e) => setConfidence(parseInt(e.target.value))}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1 px-1">
              <span>Beginner</span>
              <span>Expert</span>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={isLoading || !topic || !reason}
            className="btn-primary mt-4"
          >
            {isLoading ? 'Preparing Lesson...' : 'Start Learning!'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default Hero;
