'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Particles } from '@/components/effects/Particles';
import { AlertTriangle, Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-void text-text-primary flex items-center justify-center px-6 relative overflow-hidden">
      <Particles count={30} className="opacity-30" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl text-center relative z-10"
      >
        {/* Broken Robot Animation */}
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-accent-azure/20 to-accent-purple/20 flex items-center justify-center relative">
            <AlertTriangle className="w-16 h-16 text-accent-azure" />

            {/* Sparks */}
            <motion.div
              className="absolute top-0 right-0 w-2 h-2 bg-accent-gold rounded-full"
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
                x: [0, 10, 0],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-2 h-2 bg-accent-pink rounded-full"
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
                x: [0, -10, 0],
                y: [0, 10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: 0.5,
              }}
            />
          </div>
        </motion.div>

        <h1 className="text-d1 font-bold mb-6">
          <span className="text-gradient">404</span>
        </h1>

        <h2 className="text-h2 font-semibold mb-4">Page Not Found</h2>

        <p className="text-body-lg text-text-secondary mb-8">
          Oops! The page you're looking for seems to have wandered off into the digital void.
          Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              <Home className="w-5 h-5 mr-2" />
              Return to Home
            </Button>
          </Link>
          <Link href="/app/dashboard">
            <Button variant="secondary" size="lg">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
