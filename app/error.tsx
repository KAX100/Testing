'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Particles } from '@/components/effects/Particles';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg-void text-text-primary flex items-center justify-center px-6 relative overflow-hidden">
      <Particles count={30} className="opacity-30" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl text-center relative z-10"
      >
        {/* Overheating Core Animation */}
        <motion.div
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-error/20 to-accent-gold/20 flex items-center justify-center relative shadow-glow-outline-error">
            <AlertCircle className="w-16 h-16 text-error" />

            {/* Smoke particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-text-tertiary rounded-full opacity-50"
                style={{
                  left: `${30 + i * 10}%`,
                  bottom: '80%',
                }}
                animate={{
                  y: [-20, -60],
                  opacity: [0.5, 0],
                  scale: [1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </motion.div>

        <h1 className="text-d1 font-bold mb-6">
          <span className="text-gradient">500</span>
        </h1>

        <h2 className="text-h2 font-semibold mb-4">Something Went Wrong</h2>

        <p className="text-body-lg text-text-secondary mb-8">
          Our AI core is overheating! Don't worry, we're on it.
          Try refreshing the page or come back in a moment.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={reset}>
            <RefreshCw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
          <Button variant="secondary" size="lg" onClick={() => window.location.href = '/'}>
            Go Home
          </Button>
        </div>

        {error.digest && (
          <p className="mt-6 text-caption text-text-tertiary">
            Error ID: {error.digest}
          </p>
        )}
      </motion.div>
    </div>
  );
}
