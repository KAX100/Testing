'use client';

import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { ArrowRight } from 'lucide-react';

interface ComparisonCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function ComparisonCard({ card, isFullscreen }: ComparisonCardProps) {
  const { title, before, after } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="flex items-center justify-center gap-6 md:gap-8">
          <div className="flex-1 text-center p-6 md:p-8 bg-white/5 rounded-2xl">
            <div className="text-lg md:text-xl opacity-60 mb-4">Before</div>
            <div className="text-xl md:text-3xl font-semibold mb-3">{before.title}</div>
            <div className="text-base md:text-lg opacity-80">{before.description}</div>
          </div>
          <ArrowRight className="w-8 h-8 md:w-12 md:h-12 flex-shrink-0" />
          <div className="flex-1 text-center p-6 md:p-8 bg-white/10 rounded-2xl backdrop-blur-sm">
            <div className="text-lg md:text-xl opacity-60 mb-4">After</div>
            <div className="text-xl md:text-3xl font-semibold mb-3">{after.title}</div>
            <div className="text-base md:text-lg opacity-80">{after.description}</div>
          </div>
        </div>
      </div>
    </CardWrapper>
  );
}
