// Card Types
export type CardType =
  | 'hero'
  | 'title'
  | 'content'
  | 'split'
  | 'quote'
  | 'stats'
  | 'big-number'
  | 'grid'
  | 'timeline'
  | 'comparison'
  | 'process'
  | 'image'
  | 'closing';

export interface Card {
  id: string;
  type: CardType;
  content: Record<string, any>;
  backgroundColor?: string;
  textColor?: string;
  order: number;
}

// Template Types
export type TemplateType =
  | 'business-pitch'
  | 'startup-pitch'
  | 'product-launch'
  | 'educational'
  | 'sales-deck'
  | 'report';

export interface Template {
  id: string;
  name: string;
  type: TemplateType;
  description: string;
  cardTypes: CardType[];
  previewImage?: string;
}

// Presentation Types
export interface Presentation {
  id: string;
  userId: string;
  title: string;
  description?: string;
  cards: Card[];
  template?: TemplateType;
  isPublic: boolean;
  shareId?: string;
  createdAt: string;
  updatedAt: string;
}

// User Types
export interface UserCredits {
  userId: string;
  credits: number;
  totalGenerated: number;
  lastReset?: string;
}

// AI Generation Types
export interface GenerationRequest {
  topic: string;
  template: TemplateType;
  aiProvider?: 'claude' | 'gpt4';
  additionalContext?: string;
}

export interface GenerationResponse {
  presentationId: string;
  cards: Card[];
  creditsUsed: number;
  remainingCredits: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
