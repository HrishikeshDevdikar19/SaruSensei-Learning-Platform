import React, { useState, useEffect } from 'react';

/**
 * Renders text one character at a time (typewriter effect).
 * Accepts text as a string, safely handles React children.
 */
function TypewriterText({ text, speed = 15 }) {
  const [displayed, setDisplayed] = useState('');

  // Flatten whatever React gives us into a plain string
  const getString = (val) => {
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (Array.isArray(val)) return val.map(getString).join('');
    if (val && typeof val === 'object' && val.props && val.props.children)
      return getString(val.props.children);
    return '';
  };

  const fullText = getString(text);

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      if (i >= fullText.length) { clearInterval(timer); return; }
      setDisplayed(prev => prev + fullText[i]);
      i++;
    }, speed);
    return () => clearInterval(timer);
  }, [fullText, speed]);

  return <span>{displayed}</span>;
}

export default TypewriterText;
