'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { Bell, Search } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <header className="glass-card border-b border-border-glass-light px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between gap-4">
        {/* Search */}
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full pl-12 pr-4 py-3 glass-input rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:shadow-glow-outline-azure transition-all duration-300"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-glass-2 transition-colors">
            <Bell className="w-6 h-6 text-text-secondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-pink rounded-full" />
          </button>

          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-azure to-accent-purple flex items-center justify-center text-body-sm font-bold cursor-pointer shadow-glow-azure">
            U
          </div>
        </div>
      </div>
    </header>
  );
};
