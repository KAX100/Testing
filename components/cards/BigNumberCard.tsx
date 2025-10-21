'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';

interface BigNumberCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function BigNumberCard({ card, isFullscreen }: BigNumberCardProps) {
  const { number, label, description } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="text-center max-w-4xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="text-7xl md:text-9xl font-bold mb-6"
        >
          {number}
        </motion.div>
        <h3 className="text-3xl md:text-4xl font-semibold mb-4">{label}</h3>
        {description && (
          <p className="text-xl md:text-2xl opacity-80">{description}</p>
        )}
      </div>
    </CardWrapper>
  );
}
