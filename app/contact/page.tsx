'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Send, Mail, MessageSquare, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-bg-void text-text-primary">
      {/* Header */}
      <header className="border-b border-border-glass-light">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <h1 className="text-h3 font-bold text-gradient">Dark Neon AI</h1>
          <Button variant="secondary">Back to Home</Button>
        </div>
      </header>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-h1 font-bold mb-6">
              Get in
              <span className="text-gradient ml-3">Touch</span>
            </h2>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              Have a question or want to work together? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card variant="feature">
                <Mail className="w-6 h-6 text-accent-azure mb-4" />
                <h3 className="text-h4 font-semibold mb-2">Email</h3>
                <p className="text-body-md text-text-secondary">hello@darkneon.ai</p>
              </Card>

              <Card variant="feature">
                <MessageSquare className="w-6 h-6 text-accent-purple mb-4" />
                <h3 className="text-h4 font-semibold mb-2">Live Chat</h3>
                <p className="text-body-md text-text-secondary">Available 24/7</p>
              </Card>

              <Card variant="feature">
                <MapPin className="w-6 h-6 text-accent-pink mb-4" />
                <h3 className="text-h4 font-semibold mb-2">Location</h3>
                <p className="text-body-md text-text-secondary">San Francisco, CA</p>
              </Card>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    label="Name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />

                  <Input
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />

                  <Input
                    label="Subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />

                  <div>
                    <label className="block text-body-sm text-text-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      className="w-full px-4 py-3 glass-input rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:shadow-glow-outline-azure transition-all duration-300 min-h-[150px]"
                      placeholder="Tell us more..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
