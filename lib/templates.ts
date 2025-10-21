import { Template, CardType } from '@/types';

export const templates: Template[] = [
  {
    id: 'business-pitch',
    name: 'Business Pitch',
    type: 'business-pitch',
    description: 'Professional business proposal and investor deck',
    cardTypes: ['hero', 'content', 'stats', 'split', 'big-number', 'closing'],
  },
  {
    id: 'startup-pitch',
    name: 'Startup Pitch',
    type: 'startup-pitch',
    description: 'Perfect for startup pitches and demos',
    cardTypes: ['hero', 'content', 'big-number', 'timeline', 'stats', 'closing'],
  },
  {
    id: 'product-launch',
    name: 'Product Launch',
    type: 'product-launch',
    description: 'Showcase new products and features',
    cardTypes: ['hero', 'grid', 'comparison', 'quote', 'stats', 'closing'],
  },
  {
    id: 'educational',
    name: 'Educational',
    type: 'educational',
    description: 'Teaching and training presentations',
    cardTypes: ['title', 'content', 'process', 'split', 'quote', 'closing'],
  },
  {
    id: 'sales-deck',
    name: 'Sales Deck',
    type: 'sales-deck',
    description: 'Win clients with compelling sales decks',
    cardTypes: ['hero', 'content', 'stats', 'comparison', 'quote', 'closing'],
  },
  {
    id: 'report',
    name: 'Report',
    type: 'report',
    description: 'Data-driven reports and analytics',
    cardTypes: ['title', 'stats', 'grid', 'timeline', 'big-number', 'content'],
  },
];

export function getTemplateById(id: string): Template | undefined {
  return templates.find((t) => t.id === id);
}

export function getTemplateByType(type: string): Template | undefined {
  return templates.find((t) => t.type === type);
}
