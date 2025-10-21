'use client';

import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { Quote } from 'lucide-react';

interface QuoteCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function QuoteCard({ card, isFullscreen }: QuoteCardProps) {
  const { quote, author, role } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="max-w-4xl text-center">
        <Quote className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-8 opacity-50" />
        <blockquote className="text-2xl md:text-4xl lg:text-5xl font-serif italic mb-8">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="text-xl md:text-2xl">
          <p className="font-semibold">{author}</p>
          {role && <p className="opacity-80 mt-2">{role}</p>}
        </div>
      </div>
    </CardWrapper>
  );
}
