'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';

interface CardWrapperProps {
  card: Card;
  children: React.ReactNode;
  isFullscreen?: boolean;
}

export default function CardWrapper({ card, children, isFullscreen }: CardWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${
        isFullscreen ? 'w-screen h-screen' : 'w-full aspect-video'
      } flex items-center justify-center p-8 md:p-16 overflow-hidden`}
      style={{
        backgroundColor: card.backgroundColor || '#6366f1',
        color: card.textColor || '#ffffff',
      }}
    >
      {children}
    </motion.div>
  );
}
