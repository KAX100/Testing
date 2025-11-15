'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { User, Sparkles } from 'lucide-react';

export default function OnboardingPersonalizePage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const handleFinish = () => {
    if (name.trim()) {
      // Save user preferences
      router.push('/app/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-bg-void text-text-primary px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-azure/20 to-accent-purple/20 flex items-center justify-center mx-auto mb-8">
            <User className="w-12 h-12 text-accent-azure" />
          </div>

          <h1 className="text-h2 font-bold mb-4">
            Let's
            <span className="text-gradient ml-2">Personalize</span> Your Experience
          </h1>
          <p className="text-body-lg text-text-secondary">
            Tell us a bit about yourself to get started.
          </p>
        </motion.div>

        <Card className="p-8 mb-8">
          <div className="space-y-6">
            <Input
              label="What's your name?"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />

            <Input
              label="What's your role? (Optional)"
              placeholder="e.g., Developer, Designer, Marketer"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
        </Card>

        <div className="flex justify-center gap-4">
          <Button variant="secondary" onClick={() => router.back()}>
            Back
          </Button>
          <Button
            variant="primary"
            onClick={handleFinish}
            disabled={!name.trim()}
          >
            Go to Dashboard
            <Sparkles className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
