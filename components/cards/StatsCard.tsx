'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';

interface StatsCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function StatsCard({ card, isFullscreen }: StatsCardProps) {
  const { title, stats } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="grid grid-cols-2 gap-6 md:gap-8">
          {stats.map((stat: { label: string; value: string }, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6 md:p-8 bg-white/10 rounded-2xl backdrop-blur-sm"
            >
              <div className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">{stat.value}</div>
              <div className="text-lg md:text-xl opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}
