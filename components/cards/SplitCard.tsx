'use client';

import { Card } from '@/types';
import CardWrapper from './CardWrapper';

interface SplitCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function SplitCard({ card, isFullscreen }: SplitCardProps) {
  const { title, leftContent, rightContent } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center">{title}</h2>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-4">
            <div className="text-xl md:text-2xl whitespace-pre-line">{leftContent}</div>
          </div>
          <div className="space-y-4 border-l-4 pl-8 opacity-80">
            <div className="text-xl md:text-2xl whitespace-pre-line">{rightContent}</div>
          </div>
        </div>
      </div>
    </CardWrapper>
  );
}
