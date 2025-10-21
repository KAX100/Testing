'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { Sparkles } from 'lucide-react';

interface HeroCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function HeroCard({ card, isFullscreen }: HeroCardProps) {
  const { title, subtitle } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="text-center max-w-4xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <Sparkles className="w-16 h-16 md:w-24 md:h-24" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl lg:text-3xl opacity-90"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </CardWrapper>
  );
}
