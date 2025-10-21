'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { CheckCircle } from 'lucide-react';

interface ContentCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function ContentCard({ card, isFullscreen }: ContentCardProps) {
  const { title, points } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12">{title}</h2>
        <div className="space-y-4 md:space-y-6">
          {points.map((point: string, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-start space-x-4"
            >
              <CheckCircle className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mt-1" />
              <p className="text-xl md:text-3xl">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}
