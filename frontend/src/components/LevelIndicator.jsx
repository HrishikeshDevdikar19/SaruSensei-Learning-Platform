import React from 'react';

function LevelIndicator({ level, xp }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'rgba(255, 255, 255, 0.5)',
      padding: '5px 15px',
      borderRadius: '20px',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: 'var(--text-dark)'
    }}>
      <span style={{ fontSize: '1.2rem' }}>🎮</span>
      <div>
        Lvl {level}
      </div>
      <div style={{
        width: '60px',
        height: '8px',
        background: 'rgba(0,0,0,0.1)',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${xp}%`,
          height: '100%',
          background: 'var(--secondary)',
          transition: 'width 0.3s ease'
        }} />
      </div>
    </div>
  );
}

export default LevelIndicator;
