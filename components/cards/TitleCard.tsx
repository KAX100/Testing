'use client';

import { Card } from '@/types';
import CardWrapper from './CardWrapper';

interface TitleCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function TitleCard({ card, isFullscreen }: TitleCardProps) {
  const { title, subtitle } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-xl md:text-2xl lg:text-3xl opacity-80">{subtitle}</p>
        )}
      </div>
    </CardWrapper>
  );
}
