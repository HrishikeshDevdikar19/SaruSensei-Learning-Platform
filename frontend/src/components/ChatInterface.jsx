import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, BarChart2 } from 'lucide-react';
import MessageBubble from './MessageBubble';
import MonkeyAvatar from './MonkeyAvatar';

function ChatInterface({ messages, onSendMessage, onEvaluate, isTyping }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    onSendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen pt-16">
      {/* Chat header */}
      <div className="glass flex items-center justify-between px-6 py-3 sticky top-16 z-40"
        style={{ borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <div className="flex items-center gap-3">
          <MonkeyAvatar state={isTyping ? 'thinking' : 'idle'} size="sm" />
          <div>
            <div className="text-sm font-bold text-slate-100">SaruSensei</div>
            <div className="text-xs" style={{ color: isTyping ? '#4ade80' : '#64748b' }}>
              {isTyping ? 'Thinking...' : 'Ready to teach 🎓'}
            </div>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEvaluate}
          disabled={isTyping || messages.length < 3}
          className="glass flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all disabled:opacity-40"
          style={{ color: '#a78bfa' }}
        >
          <BarChart2 size={14} />
          Evaluate Me
        </motion.button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-6 max-w-4xl w-full mx-auto">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex items-end gap-3"
            >
              <div className="text-xl leading-none pb-1">🐒</div>
              <div className="glass-strong px-5 py-4 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <motion.div
                    key={i}
                    className="typing-dot"
                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay }}
                  />
                ))}
                <span className="text-xs text-slate-400 ml-2">SaruSensei is thinking...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="px-4 md:px-8 py-4 max-w-4xl w-full mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="glass-strong flex items-end gap-3 p-2 rounded-2xl"
            style={{ boxShadow: '0 0 30px rgba(217,70,239,0.06)' }}>
            <input
              className="flex-1 bg-transparent px-3 py-2.5 text-slate-100 placeholder-slate-500 outline-none text-sm"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Answer SaruSensei or ask a question..."
              disabled={isTyping}
            />
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="submit"
              disabled={!input.trim() || isTyping}
              className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl disabled:opacity-40 transition-all"
              style={{ background: 'linear-gradient(135deg,#d946ef,#3b82f6)' }}
            >
              <Send size={16} className="text-white" />
            </motion.button>
          </div>
        </form>
        <p className="text-center text-slate-700 text-xs mt-2">
          Powered by Google Gemini — Adaptive AI Tutoring
        </p>
      </div>
    </div>
  );
}

export default ChatInterface;
