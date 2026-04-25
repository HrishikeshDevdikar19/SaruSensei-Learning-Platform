import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Sparkles, BarChart3 } from 'lucide-react';

function Auth() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleAuth = async () => {
    setLoading(true);
    const success = await login();
    if (success) {
      navigate('/dashboard');
    } else {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-surface-raised">

      {/* LEFT — Illustration / Branding */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 lg:p-16 xl:p-24 overflow-hidden"
           style={{ background: 'linear-gradient(135deg, #6C47FF 0%, #38bdf8 100%)' }}>
        
        {/* Decorative elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3 text-white">
          <span className="text-3xl" aria-hidden="true">🐒</span>
          <span className="text-xl font-bold tracking-tight">SaruSensei</span>
        </div>

        <div className="relative z-10 max-w-lg mt-12 mb-auto">
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-[1.15] mb-8 tracking-tight">
            Learn anything,<br/>the smart way.
          </h1>
          <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-16 font-medium">
            Adaptive AI lessons that match your pace. Interactive exercises, real-time feedback, and measurable progress tracking.
          </p>

          <div className="space-y-8">
            {[
              { icon: <BookOpen size={24}/>, title: "Interactive Lessons", desc: "Step-by-step concept breakdowns that ensure complete understanding." },
              { icon: <Sparkles size={24}/>, title: "AI Adaptive", desc: "Dynamically adjusts difficulty to perfectly match your current skill level." },
              { icon: <BarChart3 size={24}/>, title: "Track Progress", desc: "Earn XP, level up, and unlock achievements as you master new skills." },
            ].map((f, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white flex-shrink-0 shadow-sm border border-white/10">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-sm font-medium text-white/40 mt-12">© 2026 SaruSensei · Powered by Google Gemini</p>
      </div>

      {/* RIGHT — Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-white shadow-[-20px_0_40px_-10px_rgba(0,0,0,0.05)] z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="w-full max-w-md mx-auto"
        >

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-12">
            <span className="text-4xl">🐒</span>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">SaruSensei</span>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Get started</h2>
            <p className="text-base text-slate-500 font-medium">Sign in with your Google account to begin your personalised learning journey.</p>
          </div>

          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full h-14 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl flex items-center justify-center gap-4 font-bold text-base transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-500/30 mb-8"
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in…
              </div>
            ) : (
              <>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>
                Continue with Google
              </>
            )}
          </button>

          <p className="text-sm text-center text-slate-500 font-medium">
            By continuing, you agree to our <a href="#" className="text-brand-600 hover:underline">Terms of Service</a> and <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Auth;
