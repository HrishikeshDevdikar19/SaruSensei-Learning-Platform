import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated SaruSensei monkey avatar.
 * idle    – gentle floating loop
 * thinking – faster wobble
 */
function MonkeyAvatar({ state = 'idle', size = 'md' }) {
  const sizes = { sm: 'text-3xl', md: 'text-5xl', lg: 'text-7xl' };
  
  const variants = {
    idle: {
      y: [0, -8, 0],
      transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
    },
    thinking: {
      rotate: [-4, 4, -4],
      y: [0, -4, 0],
      transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <motion.div
      className={`${sizes[size]} select-none leading-none`}
      animate={variants[state]}
    >
      🐒
    </motion.div>
  );
}

export default MonkeyAvatar;
