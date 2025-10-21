'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { Box } from 'lucide-react';

interface GridCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function GridCard({ card, isFullscreen }: GridCardProps) {
  const { title, items } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="grid grid-cols-2 gap-6 md:gap-8">
          {items.map((item: { title: string; description: string }, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 md:p-8 bg-white/10 rounded-2xl backdrop-blur-sm"
            >
              <Box className="w-8 h-8 md:w-10 md:h-10 mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold mb-3">{item.title}</h3>
              <p className="text-base md:text-lg opacity-80">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}
