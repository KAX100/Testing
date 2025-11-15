'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { AIOrb } from '@/components/effects/AIOrb';
import { Particles } from '@/components/effects/Particles';

export default function OnboardingWelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-bg-void text-text-primary flex items-center justify-center px-6 relative overflow-hidden">
      <Particles count={30} className="opacity-40" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl text-center relative z-10"
      >
        <AIOrb size={160} className="mx-auto mb-12" />

        <h1 className="text-h1 font-bold mb-6">
          Welcome to
          <span className="text-gradient block mt-2">Dark Neon AI</span>
        </h1>

        <p className="text-body-lg text-text-secondary mb-12 max-w-xl mx-auto">
          Let's get you set up in just a few steps. This will only take a minute.
        </p>

        <Button
          variant="primary"
          size="lg"
          onClick={() => router.push('/onboarding/use-case')}
          className="magnetic-snap"
        >
          Let's Get Started
        </Button>
      </motion.div>
    </div>
  );
}
