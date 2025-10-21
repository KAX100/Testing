'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/types';
import {
  HeroCard,
  TitleCard,
  ContentCard,
  SplitCard,
  QuoteCard,
  StatsCard,
  BigNumberCard,
  GridCard,
  TimelineCard,
  ComparisonCard,
  ProcessCard,
  ImageCard,
  ClosingCard,
} from '@/components/cards';
import { ChevronLeft, ChevronRight, X, Maximize } from 'lucide-react';

interface PresentationViewerProps {
  cards: Card[];
  isFullscreen?: boolean;
  onClose?: () => void;
}

export default function PresentationViewer({
  cards,
  isFullscreen = false,
  onClose,
}: PresentationViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreenMode, setIsFullscreenMode] = useState(isFullscreen);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        previousSlide();
      } else if (e.key === 'Escape' && isFullscreenMode) {
        setIsFullscreenMode(false);
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, isFullscreenMode, cards.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const previousSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const toggleFullscreen = () => {
    if (!isFullscreenMode) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreenMode(!isFullscreenMode);
  };

  const renderCard = (card: Card) => {
    const props = { card, isFullscreen: isFullscreenMode };

    switch (card.type) {
      case 'hero':
        return <HeroCard {...props} />;
      case 'title':
        return <TitleCard {...props} />;
      case 'content':
        return <ContentCard {...props} />;
      case 'split':
        return <SplitCard {...props} />;
      case 'quote':
        return <QuoteCard {...props} />;
      case 'stats':
        return <StatsCard {...props} />;
      case 'big-number':
        return <BigNumberCard {...props} />;
      case 'grid':
        return <GridCard {...props} />;
      case 'timeline':
        return <TimelineCard {...props} />;
      case 'comparison':
        return <ComparisonCard {...props} />;
      case 'process':
        return <ProcessCard {...props} />;
      case 'image':
        return <ImageCard {...props} />;
      case 'closing':
        return <ClosingCard {...props} />;
      default:
        return <TitleCard {...props} />;
    }
  };

  return (
    <div className={`${isFullscreenMode ? 'fixed inset-0 z-50' : 'relative'} bg-black`}>
      {renderCard(cards[currentIndex])}

      {/* Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center space-x-4 no-print">
        <button
          onClick={previousSlide}
          disabled={currentIndex === 0}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <div className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm text-white">
          {currentIndex + 1} / {cards.length}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentIndex === cards.length - 1}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={toggleFullscreen}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition"
        >
          <Maximize className="w-6 h-6 text-white" />
        </button>

        {onClose && (
          <button
            onClick={onClose}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 no-print">
        <div
          className="h-full bg-white/50 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
