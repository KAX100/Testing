'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AIOrb } from '@/components/effects/AIOrb';
import {
  PenTool,
  Code,
  BarChart,
  Image as ImageIcon,
  Briefcase,
  GraduationCap,
  Rocket,
  Users,
} from 'lucide-react';

export default function OnboardingUseCasePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const useCases = [
    { id: 'writing', icon: PenTool, label: 'AI Writing' },
    { id: 'coding', icon: Code, label: 'Code Assistant' },
    { id: 'analytics', icon: BarChart, label: 'Data Analytics' },
    { id: 'images', icon: ImageIcon, label: 'Image Generation' },
    { id: 'business', icon: Briefcase, label: 'Business Tools' },
    { id: 'education', icon: GraduationCap, label: 'Education' },
    { id: 'automation', icon: Rocket, label: 'Automation' },
    { id: 'collaboration', icon: Users, label: 'Team Collaboration' },
  ];

  const toggleSelection = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length > 0) {
      router.push('/onboarding/personalize');
    }
  };

  return (
    <div className="min-h-screen bg-bg-void text-text-primary px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <AIOrb size={100} className="mx-auto mb-8" />

          <h1 className="text-h2 font-bold mb-4">
            What will you use
            <span className="text-gradient ml-2">Dark Neon AI</span> for?
          </h1>
          <p className="text-body-lg text-text-secondary">
            Select all that apply. We'll customize your experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                variant="onboarding"
                selected={selected.includes(useCase.id)}
                onClick={() => toggleSelection(useCase.id)}
                className="text-center cursor-pointer h-full"
              >
                <useCase.icon className="w-12 h-12 text-accent-azure mx-auto mb-4" />
                <p className="text-body-md font-medium">{useCase.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <Button variant="secondary" onClick={() => router.back()}>
            Back
          </Button>
          <Button
            variant="primary"
            onClick={handleContinue}
            disabled={selected.length === 0}
          >
            Continue ({selected.length} selected)
          </Button>
        </div>
      </div>
    </div>
  );
}
