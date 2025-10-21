'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { Circle } from 'lucide-react';

interface TimelineCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function TimelineCard({ card, isFullscreen }: TimelineCardProps) {
  const { title, events } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="space-y-6">
          {events.map((event: { year: string; description: string }, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="flex items-start space-x-4 md:space-x-6"
            >
              <div className="flex flex-col items-center">
                <Circle className="w-4 h-4 md:w-6 md:h-6 fill-current" />
                {index < events.length - 1 && (
                  <div className="w-0.5 h-16 md:h-20 bg-current opacity-30 mt-2" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="text-2xl md:text-3xl font-bold mb-2">{event.year}</div>
                <div className="text-lg md:text-xl opacity-80">{event.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}
