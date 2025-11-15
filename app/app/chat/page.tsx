'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Particles } from '@/components/effects/Particles';
import { Send, Plus, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: 'Hello! How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const promptTemplates = [
    'Explain quantum computing',
    'Write a product description',
    'Generate a business plan',
    'Create a marketing strategy',
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: `I received your message: "${input}". This is a demo response from the AI assistant.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col">
      {/* Chat Header */}
      <div className="px-8 py-6 border-b border-border-glass-light">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-h3 font-bold mb-1">AI Chat</h1>
            <p className="text-body-sm text-text-secondary">Model: GPT-4 Turbo</p>
          </div>
          <Button variant="secondary">
            <Plus className="w-5 h-5 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl ${
                message.role === 'user'
                  ? 'bg-deep-user rounded-lg p-4'
                  : 'relative'
              }`}
            >
              {message.role === 'ai' && (
                <Card className="relative">
                  <Particles count={5} className="opacity-30" />
                  <div className="relative z-10">
                    <p className="text-body-md">{message.content}</p>
                  </div>
                </Card>
              )}
              {message.role === 'user' && (
                <p className="text-body-md">{message.content}</p>
              )}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <Card className="max-w-2xl">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-accent-azure rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 bg-accent-purple rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-accent-pink rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
                <span className="text-body-sm text-text-secondary ml-2">AI is thinking...</span>
              </div>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Prompt Templates */}
      {messages.length <= 1 && (
        <div className="px-8 py-4 border-t border-border-glass-light">
          <div className="flex gap-2 overflow-x-auto">
            {promptTemplates.map((template) => (
              <button
                key={template}
                onClick={() => setInput(template)}
                className="px-4 py-2 rounded-full glass-card hover:glass-card-hover text-body-sm text-text-secondary hover:text-text-primary whitespace-nowrap transition-all"
              >
                {template}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="px-8 py-6 border-t border-border-glass-light">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Type your message..."
                rows={1}
                className="w-full px-6 py-4 glass-input rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:shadow-glow-outline-azure transition-all duration-300 resize-none"
              />
            </div>
            <Button
              variant="primary"
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-6"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-caption text-text-tertiary mt-2 text-center">
            Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}
