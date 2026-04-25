import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import MonkeyAvatar from '../components/MonkeyAvatar';
import ReactMarkdown from 'react-markdown';
import { ArrowRight, CheckCircle2, XCircle, X, Send } from 'lucide-react';

function LearningSession() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [topicSetup, setTopicSetup] = useState(false);
  const [topic, setTopic] = useState('');

  const [stepData, setStepData] = useState(null);
  const [history, setHistory] = useState([]);

  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [xp, setXp] = useState(0);

  useEffect(() => {
    api.getDashboard().then(res => {
      if (!res.progress.topic) {
        setTopicSetup(true);
        setLoading(false);
      } else {
        setTopic(res.progress.topic);
        setXp(res.progress.xp);
        startSession(res.progress.topic, 'continue', 3);
      }
    });
  }, []);

  const startSession = async (t, r, c) => {
    setLoading(true);
    setTopicSetup(false);
    try {
      const data = await api.onboard(t, r, c);
      const parsed = typeof data.message === 'string' ? JSON.parse(data.message) : data.message;
      setStepData(parsed.nextStep);
      setHistory([
        { role: 'user', parts: [{ text: `Topic: ${t}` }] },
        { role: 'model', parts: [{ text: JSON.stringify(parsed) }] },
      ]);
    } catch (e) {
      console.error(e);
      alert('Error starting session');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSubmit = async () => {
    if (!userAnswer) return;
    setIsSubmitting(true);

    let isCorrect = null;
    if (stepData.options?.length > 0) {
      isCorrect = userAnswer === stepData.correctAnswer;
      setFeedback({
        isCorrect,
        message: isCorrect ? "Excellent! That's the right answer." : `Not quite right. The correct answer was: ${stepData.correctAnswer}`,
      });
    }

    const newHist = [...history, { role: 'user', parts: [{ text: userAnswer }] }];

    try {
      const data = await api.learn(newHist);
      const parsed = typeof data.message === 'string' ? JSON.parse(data.message) : data.message;
      if (parsed.feedback?.isCorrect || isCorrect) setXp(x => x + 20);

      setFeedback(prev => ({
        isCorrect: parsed.feedback?.isCorrect ?? prev?.isCorrect,
        message: parsed.feedback?.message ?? prev?.message,
        nextStepRaw: parsed,
      }));
      setHistory([...newHist, { role: 'model', parts: [{ text: JSON.stringify(parsed) }] }]);
    } catch (e) {
      console.error(e);
      alert('Error checking answer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (feedback?.nextStepRaw) {
      setStepData(feedback.nextStepRaw.nextStep);
      setUserAnswer('');
      setFeedback(null);
    }
  };

  /* LOADING */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-raised">
        <MonkeyAvatar state="thinking" size="lg" />
      </div>
    );
  }

  /* TOPIC PICKER */
  if (topicSetup) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-raised px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl bg-white p-8 sm:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 text-center">
          <div className="text-6xl mb-6">🐒</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">What do you want to learn?</h2>
          <p className="text-lg text-slate-500 mb-10 font-medium">Type any topic in the world, and SaruSensei will instantly generate a personalised, interactive lesson.</p>

          <div className="relative mb-4">
            <input
              className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl px-6 pr-16 text-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-inner"
              placeholder="e.g. JavaScript Promises, Machine Learning Basics…"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && topic && startSession(topic, 'curiosity', 3)}
            />
            <button
              disabled={!topic}
              onClick={() => startSession(topic, 'curiosity', 3)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-700 active:bg-brand-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            >
              <Send size={20} className="ml-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  /* MAIN LEARNING VIEW */
  return (
    <div className="min-h-screen bg-surface-raised pt-20 pb-12 flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col flex-1 w-full">

        {/* Top Progress Bar */}
        <div className="flex items-center gap-6 mb-8 mt-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="Back to dashboard"
          >
            <X size={24} />
          </button>

          <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Session Progress</span>
                <span className="text-sm font-black text-brand-600">{xp} XP</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-brand-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${xp % 100}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!feedback ? (
            /* ==============================
               LEARNING STEP (SPLIT PANE)
               ============================== */
            <motion.div
              key="learning"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* LEFT: Concept Explanation */}
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4 ml-2">
                  <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm">
                    <MonkeyAvatar state="idle" size="sm" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">Concept Explanation</h3>
                    <p className="text-sm text-slate-500 font-medium">Read carefully before attempting the challenge.</p>
                  </div>
                </div>

                <div className="card flex-1 p-8 sm:p-10 flex flex-col shadow-sm">
                  <div className="prose-chat flex-1 overflow-y-auto">
                    <ReactMarkdown>{stepData?.explanation}</ReactMarkdown>
                  </div>
                </div>
              </div>

              {/* RIGHT: Challenge & Input */}
              <div className="flex flex-col h-full">
                <div className="mb-4 ml-2 flex items-center">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-widest border border-brand-100">
                    Interactive Challenge
                  </span>
                </div>

                <div className="card flex-1 p-8 sm:p-10 flex flex-col shadow-sm bg-slate-50/50">
                  <div className="text-xl font-bold text-slate-900 mb-8 leading-relaxed">
                    <ReactMarkdown>{stepData?.question}</ReactMarkdown>
                  </div>

                  <div className="flex flex-col gap-4 flex-1 mb-8">
                    {stepData?.options?.length > 0 ? (
                      stepData.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => setUserAnswer(opt)}
                          className={`text-left p-5 rounded-xl transition-all border-2 text-base font-semibold focus:outline-none focus:ring-4 focus:ring-brand-500/20 ${
                            userAnswer === opt
                              ? 'bg-white border-brand-500 text-brand-700 shadow-md transform scale-[1.01]'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {opt}
                        </button>
                      ))
                    ) : (
                      <textarea
                        className="w-full bg-white border-2 border-slate-200 rounded-xl p-5 text-slate-800 resize-none flex-1 min-h-[160px] focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20 transition-all placeholder-slate-400 text-base font-medium"
                        placeholder="Type your answer here..."
                        value={userAnswer}
                        onChange={e => setUserAnswer(e.target.value)}
                      />
                    )}
                  </div>

                  <button
                    className={`w-full h-14 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 focus:outline-none focus:ring-4 focus:ring-brand-500/30
                      ${userAnswer && !isSubmitting
                        ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    disabled={!userAnswer || isSubmitting}
                    onClick={handleAnswerSubmit}
                  >
                    {isSubmitting ? 'Checking Answer...' : 'Submit Answer'}
                    {!isSubmitting && <ArrowRight size={20} />}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ==============================
               FEEDBACK STATE
               ============================== */
            <motion.div
              key="feedback"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex-1 flex items-center justify-center py-12"
            >
              <div className="w-full max-w-2xl mx-auto text-center">
                <div
                  className="card p-10 sm:p-16 shadow-2xl relative overflow-hidden"
                  style={{
                    borderColor: feedback.isCorrect ? '#22c55e' : '#ef4444',
                    borderWidth: '2px',
                    background: feedback.isCorrect ? '#f0fdf4' : '#fef2f2',
                  }}
                >
                  {/* Subtle background icon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                    {feedback.isCorrect ? <CheckCircle2 size={300} /> : <XCircle size={300} />}
                  </div>

                  <div className="relative z-10">
                    <div className="flex justify-center mb-8">
                      {feedback.isCorrect
                        ? <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center shadow-inner ring-4 ring-green-50"><CheckCircle2 size={40} className="text-green-600" /></div>
                        : <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center shadow-inner ring-4 ring-red-50"><XCircle size={40} className="text-red-600" /></div>
                      }
                    </div>

                    <h3 className={`text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      {feedback.isCorrect ? 'Correct!' : 'Incorrect'}
                    </h3>

                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 mb-10 shadow-sm border border-black/5">
                      <p className="text-slate-700 text-lg sm:text-xl font-medium leading-relaxed">
                        {feedback.message}
                      </p>
                    </div>

                    <button
                      className={`h-14 px-10 rounded-xl font-bold text-white text-lg flex items-center justify-center gap-3 mx-auto transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4
                        ${feedback.isCorrect ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500/30' : 'bg-red-600 hover:bg-red-700 focus:ring-red-500/30'}`}
                      onClick={nextStep}
                    >
                      Continue <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default LearningSession;
