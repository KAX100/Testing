'use client';

import React, { useEffect, useRef } from 'react';

export interface ParticlesProps {
  count?: number;
  className?: string;
}

export const Particles: React.FC<ParticlesProps> = ({ count = 30, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles: HTMLDivElement[] = [];
    const container = containerRef.current;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      // Random position
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;

      // Random animation delay
      particle.style.animationDelay = `${Math.random() * 3}s`;

      // Random animation duration
      particle.style.animationDuration = `${2 + Math.random() * 2}s`;

      container.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach(p => p.remove());
    };
  }, [count]);

  return (
    <div ref={containerRef} className={`particles ${className}`} />
  );
};
