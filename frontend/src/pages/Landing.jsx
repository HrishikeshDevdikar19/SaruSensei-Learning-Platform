import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MonkeyAvatar from '../components/MonkeyAvatar';
import { ArrowRight } from 'lucide-react';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#030712] relative overflow-hidden flex flex-col justify-center">
      
      {/* Massive Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-neon-dim rounded-full blur-[100px] pointer-events-none" />

      {/* Navbar overlay for Landing */}
      <nav className="absolute top-0 w-full px-8 py-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🐒</div>
          <span className="text-xl font-bold text-white tracking-tight">SaruSensei</span>
        </div>
        <button 
          onClick={() => navigate('/auth')}
          className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold transition-all backdrop-blur-md"
        >
          Sign In
        </button>
      </nav>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center mt-12"
      >
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <MonkeyAvatar state="idle" size="lg" />
        </motion.div>
        
        <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black mb-8 tracking-tighter leading-[1.1]">
          <span className="text-white">Learn anything.</span><br/>
          <span style={{ background: 'linear-gradient(90deg, #e879f9, #60a5fa, #4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Ten times faster.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          Meet your personal AI tutor. Adaptive curriculums, interactive micro-lessons, and gamified progress tracking designed to help you master any concept.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md mx-auto">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/auth')}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-100 text-black h-16 rounded-full font-bold text-xl transition-all shadow-[0_0_50px_rgba(255,255,255,0.2)]"
          >
            Start Learning Free <ArrowRight size={24} />
          </motion.button>
        </div>
        
        <div className="mt-12 flex items-center gap-4 text-slate-500 font-medium text-sm">
          <span>✔️ Powered by Google Gemini</span>
          <span>•</span>
          <span>✔️ 100% Adaptive</span>
          <span>•</span>
          <span>✔️ No credit card required</span>
        </div>
      </motion.div>

    </div>
  );
}

export default Landing;
