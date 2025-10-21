'use client';

import { Card } from '@/types';
import CardWrapper from './CardWrapper';
import { ImageIcon } from 'lucide-react';

interface ImageCardProps {
  card: Card;
  isFullscreen?: boolean;
}

export default function ImageCard({ card, isFullscreen }: ImageCardProps) {
  const { title, description, imagePrompt } = card.content;

  return (
    <CardWrapper card={card} isFullscreen={isFullscreen}>
      <div className="w-full max-w-5xl text-center">
        <div className="mb-8 md:mb-12 p-12 md:p-16 bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
          <div>
            <ImageIcon className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 opacity-50" />
            <p className="text-sm md:text-base opacity-60 italic">
              Image placeholder: {imagePrompt}
            </p>
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">{title}</h2>
        {description && (
          <p className="text-xl md:text-2xl opacity-80">{description}</p>
        )}
      </div>
    </CardWrapper>
  );
}
