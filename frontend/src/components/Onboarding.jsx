import React, { useState } from 'react';

function Onboarding({ onStart }) {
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
    <div className="onboarding-container">
      <div className="monkey-logo">🐒</div>
      <h1>Welcome to SaruSensei!</h1>
      <p className="subtitle">Your personal, adaptive AI monkey tutor.</p>

      <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="form-group">
          <label>What do you want to learn today?</label>
          <input 
            type="text" 
            placeholder="e.g. Quantum Physics, React Hooks..." 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Why do you want to learn this?</label>
          <input 
            type="text" 
            placeholder="e.g. For a test, just curious..." 
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Confidence Level: {confidence}/5</label>
          <input 
            type="range" 
            min="1" 
            max="5" 
            value={confidence}
            onChange={(e) => setConfidence(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#4b5563', marginTop: '0.5rem' }}>
            <span>Total Beginner</span>
            <span>Expert</span>
          </div>
        </div>

        <button type="submit" className="btn" disabled={isLoading || !topic || !reason}>
          {isLoading ? 'Preparing Lesson...' : 'Start Learning!'}
        </button>
      </form>
    </div>
  );
}

export default Onboarding;
