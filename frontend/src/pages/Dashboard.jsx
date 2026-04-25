import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Play, Zap, Trophy, ArrowRight, BookOpen, Target, TrendingUp } from 'lucide-react';

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.getDashboard();
        setData(res);
      } catch (error) {
        console.error("Failed to load dashboard", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-raised">
        <div className="flex gap-2">
          {[0,1,2].map(i => (
            <motion.div 
              key={i} 
              animate={{ opacity: [0.3, 1, 0.3] }} 
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="w-3 h-3 rounded-full bg-brand-500" 
            />
          ))}
        </div>
      </div>
    );
  }

  const progress = data?.progress || {};
  const topic = progress.topic;
  const level = progress.level || 1;
  const xp = progress.xp || 0;
  const xpProgress = xp % 100;
  const firstName = user?.displayName?.split(' ')[0] || 'Explorer';

  const containerAnim = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemAnim = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <div className="min-h-screen bg-surface-raised pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ---- HERO WELCOME ---- */}
        <motion.div variants={containerAnim} initial="hidden" animate="show" className="mb-10">
          <motion.div variants={itemAnim} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                Welcome back, {firstName} 👋
              </h1>
              <p className="text-lg text-slate-600">
                Ready to continue your learning journey?
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ---- STATS CARDS ---- */}
        <motion.div variants={containerAnim} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Current Level', value: level, icon: <Target size={24} />, color: 'text-brand-600', bg: 'bg-brand-100' },
            { label: 'Total XP', value: xp, icon: <Zap size={24} />, color: 'text-amber-600', bg: 'bg-amber-100' },
            { label: 'Next Level In', value: `${100 - xpProgress} XP`, icon: <TrendingUp size={24} />, color: 'text-sky-600', bg: 'bg-sky-100' },
            { label: 'Badges Earned', value: data?.badges?.length || 0, icon: <Trophy size={24} />, color: 'text-emerald-600', bg: 'bg-emerald-100' },
          ].map((stat, i) => (
            <motion.div key={i} variants={itemAnim} className="card p-6 flex items-start gap-4">
              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ---- MAIN GRID ---- */}
        <motion.div variants={containerAnim} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Continue Learning (Takes 2 columns) */}
          <motion.div variants={itemAnim} className="lg:col-span-2 card overflow-hidden flex flex-col h-full">
            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <BookOpen size={20} />
                </div>
                <span className="text-base font-bold text-brand-600 tracking-wide">Active Topic</span>
              </div>

              {topic ? (
                <>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">{topic}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
                    Pick up right where you left off. Complete the next interactive challenge to advance closer to Level {level + 1}.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Start exploring</h2>
                  <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
                    Choose any topic you're curious about, and SaruSensei will instantly build a custom, adaptive lesson for you.
                  </p>
                </>
              )}

              <div>
                <button
                  onClick={() => navigate('/learn')}
                  className="inline-flex items-center justify-center gap-3 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-500/30"
                >
                  {topic ? 'Resume Learning' : 'Start New Topic'} <Play size={20} className="fill-white" />
                </button>
              </div>
            </div>

            {/* XP Progress bar footer */}
            <div className="bg-slate-50 border-t border-slate-100 p-6 sm:px-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-slate-600">Level {level} Progress</span>
                <span className="text-sm font-bold text-brand-600">{xpProgress}/100 XP</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-brand-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column (Takes 1 column) */}
          <motion.div variants={itemAnim} className="flex flex-col gap-8">

            {/* Quote Card */}
            <div className="card p-8 bg-brand-50 border-brand-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">🐒</div>
                <h3 className="text-lg font-bold text-slate-900">SaruSensei says</h3>
              </div>
              <blockquote className="text-lg text-brand-900 font-medium leading-relaxed italic mb-6">
                "Learning is a journey, not a race. Consistent, daily practice is the key to true mastery."
              </blockquote>
              <button
                onClick={() => navigate('/learn')}
                className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-800 font-bold text-base transition-colors focus:outline-none focus:underline"
              >
                Jump to next lesson <ArrowRight size={18} />
              </button>
            </div>

            {/* Badges Card */}
            <div className="card p-8 flex-1">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-3">
                  <Trophy size={20} className="text-amber-500" /> Recent Badges
                </h3>
              </div>

              {data?.badges?.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {data.badges.slice(0, 3).map((badge, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors">
                      <div className="w-12 h-12 flex-shrink-0 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center text-2xl">
                        {badge.name.includes('🐒') ? '🐒' : '🏆'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-bold text-slate-900 truncate">{badge.name.replace('🐒','').trim()}</p>
                        <p className="text-sm text-slate-500">{new Date(badge.earnedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                  <div className="text-4xl mb-4 opacity-50">🎯</div>
                  <p className="text-base font-medium text-slate-600">No badges yet</p>
                  <p className="text-sm text-slate-500 mt-1">Complete lessons to earn them!</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}

export default Dashboard;
