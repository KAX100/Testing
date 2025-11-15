'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  Sparkles,
  TrendingUp,
  Clock,
  Zap,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  Plus,
} from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: 'AI Chats', value: '1,234', change: '+12%', icon: MessageSquare, color: 'azure' },
    { label: 'Documents', value: '56', change: '+8%', icon: FileText, color: 'purple' },
    { label: 'Images Created', value: '89', change: '+24%', icon: ImageIcon, color: 'pink' },
    { label: 'Automations', value: '12', change: '+4%', icon: Zap, color: 'gold' },
  ];

  const recentDocs = [
    { id: 1, title: 'Q4 Business Plan', type: 'Document', date: '2 hours ago' },
    { id: 2, title: 'Marketing Strategy', type: 'Document', date: '5 hours ago' },
    { id: 3, title: 'Product Roadmap', type: 'Document', date: '1 day ago' },
  ];

  const quickActions = [
    { icon: MessageSquare, label: 'New Chat', href: '/app/chat' },
    { icon: FileText, label: 'New Document', href: '/app/documents' },
    { icon: ImageIcon, label: 'Generate Image', href: '/app/image-tools' },
    { icon: Zap, label: 'Create Automation', href: '/app/automations' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-h2 font-bold mb-2">
          Welcome Back
          <span className="text-gradient ml-2">to Dark Neon</span>
        </h1>
        <p className="text-body-lg text-text-secondary">
          Here's what's happening with your AI projects today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card variant="interactive" className="relative overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-accent-${stat.color}/20 flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-accent-${stat.color}`} />
                </div>
                <span className="text-caption text-success font-medium">{stat.change}</span>
              </div>
              <h3 className="text-h2 font-bold mb-1">{stat.value}</h3>
              <p className="text-body-sm text-text-secondary">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-h3 font-semibold">Quick Start</h2>
              <Sparkles className="w-5 h-5 text-accent-azure" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  className="flex items-center gap-4 p-4 rounded-lg glass-card hover:glass-card-hover hover:shadow-glow-outline-azure transition-all duration-300 text-left group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-azure/20 to-accent-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <action.icon className="w-6 h-6 text-accent-azure" />
                  </div>
                  <div>
                    <p className="text-body-md font-medium mb-1">{action.label}</p>
                    <p className="text-caption text-text-tertiary">Start creating</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Documents */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-h3 font-semibold">Recent Docs</h2>
              <Clock className="w-5 h-5 text-accent-purple" />
            </div>

            <div className="space-y-4">
              {recentDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-lg glass-card hover:glass-card-hover transition-all cursor-pointer"
                >
                  <h3 className="text-body-md font-medium mb-1">{doc.title}</h3>
                  <div className="flex items-center gap-2 text-caption text-text-tertiary">
                    <FileText className="w-3 h-3" />
                    <span>{doc.type}</span>
                    <span>•</span>
                    <span>{doc.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="secondary" className="w-full mt-6">
              View All Documents
            </Button>
          </Card>
        </motion.div>
      </div>

      {/* Usage Chart Card */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-h3 font-semibold mb-2">Usage Stats</h2>
            <p className="text-body-sm text-text-secondary">Your AI activity over the past 30 days</p>
          </div>
          <TrendingUp className="w-6 h-6 text-success" />
        </div>

        {/* Placeholder for chart */}
        <div className="h-64 rounded-lg glass-card flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-accent-azure mx-auto mb-4 opacity-50" />
            <p className="text-body-md text-text-tertiary">Chart visualization</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
