'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out our platform',
      icon: Sparkles,
      features: [
        '3 AI presentations',
        'Basic AI chat',
        '5 GB storage',
        'Community support',
        'Basic analytics',
      ],
      cta: 'Start Free',
      variant: 'secondary' as const,
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      description: 'For professionals and creators',
      icon: Zap,
      popular: true,
      features: [
        'Unlimited presentations',
        'Advanced AI models',
        '100 GB storage',
        'Priority support',
        'Advanced analytics',
        'API access',
        'Custom branding',
        'Team collaboration (up to 5)',
      ],
      cta: 'Start Pro Trial',
      variant: 'primary' as const,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'For large teams and organizations',
      icon: Crown,
      features: [
        'Everything in Pro',
        'Unlimited team members',
        'Unlimited storage',
        'Dedicated support',
        'Custom AI training',
        'SLA guarantee',
        'On-premise deployment',
        'Advanced security',
      ],
      cta: 'Contact Sales',
      variant: 'secondary' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-bg-void text-text-primary">
      {/* Header */}
      <header className="border-b border-border-glass-light">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <h1 className="text-h3 font-bold text-gradient">Dark Neon AI</h1>
          <Button variant="secondary">Back to Home</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-h1 font-bold mb-6">
            Choose Your
            <span className="text-gradient ml-3">Perfect Plan</span>
          </h2>
          <p className="text-body-lg text-text-secondary">
            Start free, upgrade when you need. No hidden fees, cancel anytime.
          </p>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-rainbow-edge text-text-primary text-caption font-semibold">
                  Most Popular
                </div>
              )}
              <Card
                variant="feature"
                className={`h-full flex flex-col ${
                  plan.popular ? 'shadow-glow-azure border-2 border-accent-azure' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-azure/20 to-accent-purple/20 flex items-center justify-center mb-6">
                  <plan.icon className="w-6 h-6 text-accent-azure" />
                </div>

                <h3 className="text-h3 font-bold mb-2">{plan.name}</h3>
                <p className="text-body-sm text-text-secondary mb-6">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-h1 font-bold">{plan.price}</span>
                  <span className="text-body-md text-text-secondary ml-2">/ {plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent-azure flex-shrink-0 mt-0.5" />
                      <span className="text-body-md text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button variant={plan.variant} size="lg" className="w-full">
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
