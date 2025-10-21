'use client';

import { motion } from 'framer-motion';
import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { ArrowRight } from 'lucide-react';

interface ProcessCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function ProcessCard({ card, isFullscreen }: ProcessCardProps) {
  const { title, steps } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
          {steps.map((step: { title: string; description: string }, index: number) => (
            <div key={index} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                className="flex-1 text-center p-6 md:p-8 bg-white/10 rounded-2xl backdrop-blur-sm min-w-[200px]"
              >
                <div className="text-3xl md:text-4xl font-bold mb-3">
                  {index + 1}
                </div>
                <div className="text-xl md:text-2xl font-semibold mb-2">{step.title}</div>
                <div className="text-sm md:text-base opacity-80">{step.description}</div>
              </motion.div>
              {index < steps.length - 1 && (
                <ArrowRight className="hidden md:block w-8 h-8 mx-4 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}
