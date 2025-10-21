'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { ArrowRight } from 'lucide-react';

interface ClosingCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function ClosingCard({ card, isFullscreen }: ClosingCardProps) {
  const { title, subtitle, ctaText } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">{title}</h1>
        {subtitle && (
          <p className="text-xl md:text-2xl lg:text-3xl opacity-80 mb-12">{subtitle}</p>
        )}
        {ctaText && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-white/20 hover:bg-white/30 px-8 py-4 md:px-12 md:py-6 rounded-full text-xl md:text-2xl font-semibold backdrop-blur-sm transition"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        )}
      </div>
    </CardWrapper>
  );
}
