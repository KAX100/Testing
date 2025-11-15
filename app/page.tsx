'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HolographicMesh } from '@/components/effects/HolographicMesh';
import { Particles } from '@/components/effects/Particles';
import {
  Sparkles,
  Zap,
  Brain,
  Rocket,
  Shield,
  MessageSquare,
  FileText,
  Image as ImageIcon,
  BarChart3,
  Users,
  Check,
  ArrowRight,
} from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: MessageSquare,
      title: 'AI Chat',
      description: 'Converse with advanced AI models in real-time with context-aware responses.',
    },
    {
      icon: FileText,
      title: 'Document AI',
      description: 'Generate, analyze, and transform documents with AI-powered insights.',
    },
    {
      icon: ImageIcon,
      title: 'Image Tools',
      description: 'Create stunning visuals with AI-powered image generation and editing.',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track usage, monitor performance, and gain insights from your AI operations.',
    },
    {
      icon: Zap,
      title: 'Automation',
      description: 'Build powerful workflows and automate repetitive tasks with AI.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with shared projects and team workspaces.',
    },
  ];

  const benefits = [
    'Lightning-fast AI responses',
    'Enterprise-grade security',
    'Unlimited project storage',
    '24/7 customer support',
    'API access included',
    'Custom model training',
  ];

  return (
    <div className="min-h-screen bg-bg-void text-text-primary overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <HolographicMesh />
        <Particles count={40} className="opacity-50" />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
              <Sparkles className="w-4 h-4 text-accent-azure" />
              <span className="text-body-sm text-text-secondary">
                Powered by Next-Gen AI Technology
              </span>
            </div>

            <h1 className="text-d1 font-bold mb-6 text-gradient-rainbow">
              The Future of AI
              <br />
              <span className="text-text-primary">Starts Here</span>
            </h1>

            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto mb-12">
              Experience the most advanced AI platform designed for creators, developers, and innovators.
              Harness the power of cutting-edge AI with our beautiful, intuitive Dark Neon interface.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button variant="primary" size="lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="secondary" size="lg">
                View Demo
              </Button>
            </div>

            {/* 3D AI Cube Placeholder */}
            <motion.div
              className="mx-auto w-64 h-64 glass-card rounded-2xl flex items-center justify-center float"
              animate={{
                rotateY: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <Brain className="w-32 h-32 text-accent-azure" strokeWidth={1} />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-accent-azure/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-accent-azure rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-h1 font-bold mb-6">
              Powerful Features for
              <span className="text-gradient ml-3">Every Need</span>
            </h2>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              Everything you need to harness the power of AI in one beautiful platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="feature" className="h-full">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-accent-azure/20 to-accent-purple/20 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-accent-azure" />
                  </div>
                  <h3 className="text-h4 font-semibold mb-3">{feature.title}</h3>
                  <p className="text-body-md text-text-secondary">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-bg-mid/50 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
                <Shield className="w-4 h-4 text-accent-purple" />
                <span className="text-body-sm text-text-secondary">
                  Enterprise Ready
                </span>
              </div>

              <h2 className="text-h1 font-bold mb-6">
                Built for
                <span className="text-gradient ml-3">Scale & Performance</span>
              </h2>

              <p className="text-body-lg text-text-secondary mb-8">
                Our platform is designed to handle enterprise workloads while maintaining
                the speed and reliability your team needs.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent-azure/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-accent-azure" />
                    </div>
                    <span className="text-body-md text-text-primary">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative glass-card rounded-2xl p-12 shadow-glow-purple">
                <Particles count={20} />
                <div className="relative z-10">
                  <Rocket className="w-24 h-24 text-accent-purple mb-6 float" />
                  <h3 className="text-h3 font-semibold mb-4">Ready to Launch?</h3>
                  <p className="text-body-md text-text-secondary mb-6">
                    Join thousands of teams already using our platform to transform their workflow.
                  </p>
                  <Button variant="primary" size="lg">
                    Get Started Free
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 md:p-16 shadow-glow-azure"
          >
            <h2 className="text-h1 font-bold mb-6">
              Start Building the Future
              <span className="text-gradient block mt-2">Today</span>
            </h2>
            <p className="text-body-lg text-text-secondary mb-10 max-w-2xl mx-auto">
              No credit card required. Start with 3 free projects and experience
              the power of next-generation AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Start Free Trial
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="secondary" size="lg">
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border-glass-light py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-body-sm text-text-tertiary">
            © 2025 Dark Neon AI SaaS. Built with cutting-edge technology.
          </p>
        </div>
      </footer>
    </div>
  );
}
