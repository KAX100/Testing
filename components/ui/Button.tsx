'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'lg' | 'md';
  children: React.ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, isLoading, disabled, ...props }, ref) => {
    const baseStyles = 'relative overflow-hidden transition-all duration-300 ease-in-out rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed';

    const variantStyles = {
      primary: 'bg-rainbow-edge text-text-primary shadow-glow-primary hover:shadow-glow-azure active:scale-[0.98]',
      secondary: 'glass-card text-text-primary border border-accent-azure hover:glass-card-hover hover:shadow-glow-primary active:scale-[0.98]',
      tertiary: 'bg-transparent text-text-secondary hover:bg-glass-1 hover:text-text-primary active:scale-[0.98]',
    };

    const sizeStyles = {
      lg: 'px-8 py-4 text-btn-lg',
      md: 'px-6 py-3 text-btn-md',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Ripple effect */}
        <span className="absolute inset-0 overflow-hidden rounded-lg">
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </span>

        {/* Content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading...
            </>
          ) : (
            children
          )}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
