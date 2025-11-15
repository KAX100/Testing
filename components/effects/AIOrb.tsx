'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface AIOrbProps {
  size?: number;
  className?: string;
}

export const AIOrb: React.FC<AIOrbProps> = ({ size = 120, className = '' }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-accent-azure/20 blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Middle layer */}
      <motion.div
        className="absolute inset-2 rounded-full bg-gradient-to-br from-accent-azure/40 to-accent-purple/40 blur-xl"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Core orb */}
      <motion.div
        className="absolute inset-4 rounded-full bg-gradient-to-br from-accent-azure to-accent-purple shadow-glow-azure ai-orb"
        style={{
          boxShadow: '0 0 20px rgba(0, 212, 255, 0.6), inset 0 0 20px rgba(0, 212, 255, 0.3)',
        }}
      >
        {/* Internal filaments */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <motion.circle
            cx="50"
            cy="50"
            r="20"
            fill="none"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="0.5"
            animate={{
              r: [20, 25, 20],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="15"
            fill="none"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="0.5"
            animate={{
              r: [15, 18, 15],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
          />
        </svg>
      </motion.div>

      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-4 h-4 rounded-full bg-white shadow-glow-azure"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  );
};
