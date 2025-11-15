'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'feature' | 'interactive' | 'onboarding';
  selected?: boolean;
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', selected = false, className, children, ...props }, ref) => {
    const baseStyles = 'glass-card rounded-xl shadow-glass-card backdrop-blur-md transition-all duration-500';

    const variantStyles = {
      default: 'p-6',
      feature: 'p-8 hover:glass-card-hover hover:shadow-glow-outline-purple hover:scale-[1.02]',
      interactive: 'p-6 cursor-pointer hover:glass-card-hover hover:shadow-glow-outline-azure card-3d',
      onboarding: `p-8 cursor-pointer border-2 ${selected ? 'border-accent-azure shadow-glow-outline-azure' : 'border-transparent holographic-border'}`,
    };

    if (variant === 'onboarding') {
      return (
        <motion.div
          ref={ref}
          className={cn(baseStyles, variantStyles[variant], className)}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: selected ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          {...props}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        whileHover={variant === 'interactive' || variant === 'feature' ? { y: -4 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
