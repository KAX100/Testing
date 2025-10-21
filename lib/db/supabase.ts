import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database schema will be created with these SQL commands:
/*
-- Presentations table
CREATE TABLE presentations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  cards JSONB NOT NULL,
  template TEXT,
  is_public BOOLEAN DEFAULT false,
  share_id TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User credits table
CREATE TABLE user_credits (
  user_id TEXT PRIMARY KEY,
  credits INTEGER DEFAULT 3,
  total_generated INTEGER DEFAULT 0,
  last_reset TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_presentations_user_id ON presentations(user_id);
CREATE INDEX idx_presentations_share_id ON presentations(share_id);
CREATE INDEX idx_presentations_created_at ON presentations(created_at DESC);

-- Enable Row Level Security
ALTER TABLE presentations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;

-- RLS Policies for presentations
CREATE POLICY "Users can view their own presentations"
  ON presentations FOR SELECT
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub' OR is_public = true);

CREATE POLICY "Users can insert their own presentations"
  ON presentations FOR INSERT
  WITH CHECK (user_id = current_setting('request.jwt.claims')::json->>'sub');

CREATE POLICY "Users can update their own presentations"
  ON presentations FOR UPDATE
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');

CREATE POLICY "Users can delete their own presentations"
  ON presentations FOR DELETE
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');

-- RLS Policies for user_credits
CREATE POLICY "Users can view their own credits"
  ON user_credits FOR SELECT
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');

CREATE POLICY "Users can update their own credits"
  ON user_credits FOR UPDATE
  USING (user_id = current_setting('request.jwt.claims')::json->>'sub');
*/
