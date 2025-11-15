'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const HolographicMesh: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient mesh */}
      <motion.div
        className="absolute inset-0 hero-mesh opacity-60"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
      />

      {/* Neural network nodes */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#b57aff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ff007a" stopOpacity="0.6" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        <motion.line
          x1="10%" y1="20%" x2="30%" y2="40%"
          stroke="url(#nodeGradient)"
          strokeWidth="1"
          opacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.line
          x1="30%" y1="40%" x2="60%" y2="30%"
          stroke="url(#nodeGradient)"
          strokeWidth="1"
          opacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: 'reverse', delay: 0.3 }}
        />
        <motion.line
          x1="60%" y1="30%" x2="85%" y2="50%"
          stroke="url(#nodeGradient)"
          strokeWidth="1"
          opacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', delay: 0.6 }}
        />
        <motion.line
          x1="30%" y1="60%" x2="60%" y2="70%"
          stroke="url(#nodeGradient)"
          strokeWidth="1"
          opacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, repeat: Infinity, repeatType: 'reverse', delay: 0.9 }}
        />

        {/* Glowing nodes */}
        <motion.circle
          cx="10%" cy="20%"
          r="4"
          fill="#00d4ff"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="30%" cy="40%"
          r="4"
          fill="#b57aff"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <motion.circle
          cx="60%" cy="30%"
          r="4"
          fill="#ff007a"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
        <motion.circle
          cx="85%" cy="50%"
          r="4"
          fill="#ffc947"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        />
        <motion.circle
          cx="30%" cy="60%"
          r="4"
          fill="#00fff5"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
        />
        <motion.circle
          cx="60%" cy="70%"
          r="4"
          fill="#00d4ff"
          filter="url(#glow)"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
        />
      </svg>
    </div>
  );
};
