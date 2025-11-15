'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-body-sm text-text-secondary mb-2">
            {label}
          </label>
        )}
        <motion.div
          animate={{
            boxShadow: isFocused
              ? error
                ? '0 0 0 2px rgba(255, 71, 87, 0.3), 0 0 15px rgba(255, 71, 87, 0.3)'
                : '0 0 0 2px rgba(0, 212, 255, 0.3), 0 0 15px rgba(0, 212, 255, 0.3)'
              : 'none',
          }}
          className="rounded-lg"
        >
          <input
            ref={ref}
            className={cn(
              'w-full px-4 py-3 glass-input rounded-lg text-text-primary placeholder:text-text-tertiary',
              'focus:outline-none transition-all duration-300',
              error && 'border-error',
              className
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </motion.div>
        {error && (
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-2 text-caption text-error"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
