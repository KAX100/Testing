'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Image as ImageIcon,
  Zap,
  FolderKanban,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/app/dashboard' },
    { icon: MessageSquare, label: 'AI Chat', href: '/app/chat' },
    { icon: FileText, label: 'Documents', href: '/app/documents' },
    { icon: ImageIcon, label: 'Image Tools', href: '/app/image-tools' },
    { icon: Zap, label: 'Automations', href: '/app/automations' },
    { icon: FolderKanban, label: 'Projects', href: '/app/projects' },
    { icon: Users, label: 'Team', href: '/app/team' },
    { icon: Settings, label: 'Settings', href: '/app/settings' },
  ];

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      className="glass-card border-r border-border-glass-light h-screen sticky top-0 flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 border-b border-border-glass-light flex items-center justify-between">
        {!collapsed && (
          <h1 className="text-h4 font-bold text-gradient">Dark Neon</h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-glass-2 transition-colors ml-auto"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5 text-text-secondary" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-text-secondary" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                  isActive
                    ? 'bg-rainbow-edge text-text-primary shadow-glow-primary'
                    : 'text-text-secondary hover:bg-glass-2 hover:text-text-primary'
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="text-body-md font-medium">{item.label}</span>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      {!collapsed && (
        <div className="p-4 border-t border-border-glass-light">
          <div className="flex items-center gap-3 p-3 rounded-lg glass-card cursor-pointer hover:glass-card-hover transition-all">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-azure to-accent-purple flex items-center justify-center text-body-sm font-bold">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-body-sm font-medium truncate">User Name</p>
              <p className="text-caption text-text-tertiary">Pro Plan</p>
            </div>
          </div>
        </div>
      )}
    </motion.aside>
  );
};
