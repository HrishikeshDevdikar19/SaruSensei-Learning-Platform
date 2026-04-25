import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Target, Brain } from 'lucide-react';
import MonkeyAvatar from './MonkeyAvatar';

const STEPS = [
  {
    id: 0,
    icon: <BookOpen size={20} className="text-purple-400" />,
    label: "What do you want to learn?",
    placeholder: "e.g. React Hooks, Quantum Physics, Piano...",
    key: 'topic',
  },
  {
    id: 1,
    icon: <Target size={20} className="text-blue-400" />,
    label: "Why do you want to learn this?",
    placeholder: "e.g. Career change, personal curiosity, exam prep...",
    key: 'reason',
  },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

function OnboardingScreen({ onStart }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState({ topic: '', reason: '', confidence: 3 });
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step < STEPS.length) {
      setDirection(1);
      setStep(s => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep(s => s - 1);
    }
  };

  const handleSubmit = async () => {
    if (!form.topic || !form.reason) return;
    setIsLoading(true);
    await onStart(form);
    setIsLoading(false);
  };

  const currentIsValid = step < STEPS.length
    ? form[STEPS[step].key]?.trim().length > 0
    : true;

  const confidenceLabels = ['', 'Total Beginner', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

  return (
    <div className="relative flex items-center justify-center min-h-screen px-4 pt-20">
      <div className="w-full max-w-lg">
        {/* Monkey + Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-10"
        >
          <MonkeyAvatar state={isLoading ? 'thinking' : 'idle'} size="lg" />
          <h1
            className="mt-4 text-4xl font-extrabold text-center"
            style={{ background: 'linear-gradient(90deg,#e879f9,#60a5fa,#4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
          >
            SaruSensei
          </h1>
          <p className="text-slate-400 mt-1 text-center">Your personal AI learning companion 🎓</p>
        </motion.div>

        {/* Step Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-strong rounded-3xl p-8"
          style={{ boxShadow: '0 0 60px rgba(217,70,239,0.08)' }}
        >
          {/* Progress dots */}
          <div className="flex gap-2 mb-8 justify-center">
            {[...STEPS, { id: STEPS.length }].map((_, i) => (
              <motion.div
                key={i}
                className="rounded-full h-1.5"
                animate={{
                  width: i === step ? 28 : 8,
                  background: i <= step ? 'linear-gradient(90deg,#d946ef,#3b82f6)' : 'rgba(255,255,255,0.15)',
                }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            {step < STEPS.length ? (
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <div className="flex items-center gap-2 mb-2 text-slate-400 text-sm font-medium">
                  {STEPS[step].icon}
                  <span>Step {step + 1} of {STEPS.length + 1}</span>
                </div>
                <label className="block text-lg font-semibold text-slate-100 mb-4">
                  {STEPS[step].label}
                </label>
                <input
                  autoFocus
                  className="input-glass"
                  placeholder={STEPS[step].placeholder}
                  value={form[STEPS[step].key]}
                  onChange={e => setForm(f => ({ ...f, [STEPS[step].key]: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && currentIsValid && handleNext()}
                />
              </motion.div>
            ) : (
              /* Confidence step */
              <motion.div
                key="confidence"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <div className="flex items-center gap-2 mb-2 text-slate-400 text-sm font-medium">
                  <Brain size={20} className="text-green-400" />
                  <span>Step 3 of 3</span>
                </div>
                <label className="block text-lg font-semibold text-slate-100 mb-6">
                  How confident are you with <span style={{ color: '#e879f9' }}>{form.topic || 'this topic'}</span>?
                </label>

                <div className="text-center mb-4">
                  <motion.span
                    key={form.confidence}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-bold"
                    style={{ background: 'linear-gradient(90deg,#d946ef,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                  >
                    {confidenceLabels[form.confidence]}
                  </motion.span>
                </div>

                <input
                  type="range"
                  min={1}
                  max={5}
                  value={form.confidence}
                  onChange={e => setForm(f => ({ ...f, confidence: parseInt(e.target.value) }))}
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2 px-1">
                  <span>1 – Beginner</span>
                  <span>5 – Expert</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleBack}
                className="flex-1 py-3 rounded-2xl font-semibold text-slate-400 glass transition-colors hover:text-white"
              >
                Back
              </motion.button>
            )}

            {step < STEPS.length ? (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
                disabled={!currentIsValid}
                className="flex-1 btn-glow flex items-center justify-center gap-2"
              >
                Continue <ArrowRight size={18} />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-1 btn-glow flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <MonkeyAvatar size="sm" state="thinking" />
                    <span>Preparing...</span>
                  </>
                ) : (
                  <>Start Learning! 🚀</>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>

        <p className="text-center text-slate-600 text-xs mt-6">
          Powered by Google Gemini 🤖 • Adaptive AI tutoring
        </p>
      </div>
    </div>
  );
}

export default OnboardingScreen;
