import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

const SECTION_STYLES = {
  '📘': { accent: '#818cf8', bg: 'rgba(129,140,248,0.08)', border: 'rgba(129,140,248,0.2)', label: 'Concept' },
  '💡': { accent: '#fbbf24', bg: 'rgba(251,191,36,0.07)', border: 'rgba(251,191,36,0.2)', label: 'Example' },
  '❓': { accent: '#34d399', bg: 'rgba(52,211,153,0.07)', border: 'rgba(52,211,153,0.2)', label: 'Question' },
  '✅': { accent: '#4ade80', bg: 'rgba(74,222,128,0.07)', border: 'rgba(74,222,128,0.2)', label: 'Evaluation' },
  '🧠': { accent: '#60a5fa', bg: 'rgba(96,165,250,0.07)', border: 'rgba(96,165,250,0.2)', label: 'Feedback' },
  '⬆️': { accent: '#e879f9', bg: 'rgba(232,121,249,0.07)', border: 'rgba(232,121,249,0.2)', label: 'Next' },
  '🏆': { accent: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.3)', label: 'Badge' },
  '🧪': { accent: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)', label: 'Quiz' },
};
const EMOJI_KEYS = Object.keys(SECTION_STYLES);

function parseStructuredMessage(text) {
  const lines = text.split('\n');
  const sections = [];
  let current = null;
  for (const line of lines) {
    const found = EMOJI_KEYS.find(e => line.startsWith(e));
    if (found) {
      if (current) sections.push(current);
      current = { emoji: found, content: line.replace(found, '').replace(/^[\s:]+/, '') };
    } else if (current) {
      current.content += '\n' + line;
    } else {
      if (!sections.length || sections[sections.length - 1].emoji !== 'plain') {
        sections.push({ emoji: 'plain', content: line });
      } else {
        sections[sections.length - 1].content += '\n' + line;
      }
    }
  }
  if (current) sections.push(current);
  return sections.filter(s => s.content.trim());
}

function StructuredSection({ emoji, content, index }) {
  const s = SECTION_STYLES[emoji];
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      style={{ background: s.bg, border: `1px solid ${s.border}`, borderLeft: `3px solid ${s.accent}`, borderRadius: 12, padding: '0.85rem 1rem', marginBottom: '0.5rem' }}
    >
      <div style={{ color: s.accent, fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.35rem' }}>
        {emoji} {s.label}
      </div>
      <div className="prose-chat text-slate-200 text-sm leading-relaxed">
        <ReactMarkdown>{content.trim()}</ReactMarkdown>
      </div>
    </motion.div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  const rawText = message.parts.map(p => p.text).join('\n');
  const hasStructure = EMOJI_KEYS.some(e => rawText.includes(e));
  const sections = hasStructure ? parseStructuredMessage(rawText) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end w-full`}
    >
      <div className="text-xl leading-none flex-shrink-0 pb-1">{isUser ? '🧑‍🎓' : '🐒'}</div>
      <div className={`max-w-[78%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        {isUser ? (
          <div className="px-5 py-3.5 rounded-2xl rounded-br-sm text-white text-sm leading-relaxed"
            style={{ background: 'linear-gradient(135deg,rgba(217,70,239,0.7),rgba(59,130,246,0.7))', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
            {rawText}
          </div>
        ) : sections ? (
          <div className="w-full">
            {sections.map((s, i) =>
              s.emoji === 'plain'
                ? <div key={i} className="prose-chat text-slate-300 text-sm mb-2"><ReactMarkdown>{s.content}</ReactMarkdown></div>
                : <StructuredSection key={i} emoji={s.emoji} content={s.content} index={i} />
            )}
          </div>
        ) : (
          <div className="glass-strong px-5 py-4 rounded-2xl rounded-bl-sm prose-chat text-sm" style={{ color: '#e2e8f0' }}>
            <ReactMarkdown>{rawText}</ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default MessageBubble;
