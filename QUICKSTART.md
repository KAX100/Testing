# Quick Start Guide

Get your AI Presentation SaaS running in 5 minutes locally.

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Git

## 1. Clone & Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd Testing

# Install dependencies
npm install
```

## 2. Set Up Environment (2 minutes)

```bash
# Copy environment template
cp .env.example .env
```

### Get Your API Keys

**Clerk (Required - Free):**
1. Visit https://dashboard.clerk.com
2. Create new application
3. Copy Publishable Key and Secret Key

**Supabase (Required - Free):**
1. Visit https://supabase.com/dashboard
2. Create new project (wait ~2 min for provisioning)
3. Go to Settings → API
4. Copy Project URL and anon/public key

**Anthropic (Required - Paid):**
1. Visit https://console.anthropic.com
2. Generate API key
3. Add credits to account ($5 minimum)

**OpenAI (Optional - Paid):**
1. Visit https://platform.openai.com
2. Generate API key
3. Add credits to account

### Update .env

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# AI
ANTHROPIC_API_KEY=sk-ant-your_key_here
OPENAI_API_KEY=sk-your_key_here  # Optional
```

## 3. Set Up Database (1 minute)

1. Open https://supabase.com/dashboard
2. Select your project
3. Click "SQL Editor"
4. Copy this SQL and run it:

```sql
-- Enable UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tables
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

-- Enable RLS
ALTER TABLE presentations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own presentations or public" ON presentations FOR SELECT USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub' OR is_public = true);
CREATE POLICY "Users can insert own presentations" ON presentations FOR INSERT WITH CHECK (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
CREATE POLICY "Users can update own presentations" ON presentations FOR UPDATE USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
CREATE POLICY "Users can delete own presentations" ON presentations FOR DELETE USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
CREATE POLICY "Users can view own credits" ON user_credits FOR SELECT USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
CREATE POLICY "Users can insert own credits" ON user_credits FOR INSERT WITH CHECK (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
CREATE POLICY "Users can update own credits" ON user_credits FOR UPDATE USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
```

## 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## 5. Test the Application

1. **Sign Up**: Click "Get Started" and create account
2. **Create Presentation**: Click "Create New Presentation"
3. **Generate**:
   - Enter topic: "AI Product Launch"
   - Select template: "Startup Pitch"
   - Click "Generate"
   - Wait ~30 seconds
4. **View**: Navigate through slides with arrow keys
5. **Share**: Click share button to get public link
6. **Export**: Click "Export PDF" to download

## Troubleshooting

### "Unauthorized" Error
- Check Clerk keys are correct in `.env`
- Verify Clerk domain includes `localhost:3000`
- Try clearing browser cookies

### "Database Error"
- Verify Supabase URL and key
- Ensure SQL schema was run successfully
- Check Supabase project is active

### "AI Generation Failed"
- Verify Anthropic API key is valid
- Check API key has credits
- Try using GPT-4 instead

### "Module Not Found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Use different port
PORT=3001 npm run dev
```

## Next Steps

- ✅ Read [README.md](README.md) for full documentation
- ✅ Review [FEATURES.md](FEATURES.md) for feature details
- ✅ Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- ✅ Explore the codebase and customize
- ✅ Add your own card types and templates

## File Structure Overview

```
Testing/
├── app/
│   ├── api/              # API routes
│   │   ├── generate/     # AI generation
│   │   ├── presentations/# CRUD operations
│   │   └── credits/      # Credit management
│   ├── dashboard/        # User dashboard
│   ├── presentation/     # Presentation viewer
│   └── share/           # Public sharing
├── components/
│   ├── cards/           # 13 card types
│   └── presentation/    # Viewer component
├── lib/
│   ├── ai/              # AI integrations
│   ├── db/              # Database client
│   └── utils.ts         # Utilities
└── types/               # TypeScript types
```

## Common Customizations

### Add New Card Type

1. Create `components/cards/MyCard.tsx`
2. Add to `components/cards/index.ts`
3. Update `types/index.ts` CardType
4. Add to PresentationViewer switch statement
5. Update AI prompt in `lib/ai/claude.ts`

### Add New Template

1. Update `types/index.ts` TemplateType
2. Add to `lib/templates.ts`
3. Update landing page template list
4. Add to dashboard template selector

### Customize Styling

Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    },
  },
}
```

### Change Credit Amount

Edit `lib/db/supabase.ts` SQL schema:
```sql
credits INTEGER DEFAULT 10,  -- Change from 3 to 10
```

## Development Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
# Run in Supabase SQL Editor

# Deployment
git push            # Triggers Vercel deployment (if connected)
```

## API Endpoints

- `POST /api/generate` - Generate presentation
- `GET /api/presentations` - List presentations
- `GET /api/presentations/[id]` - Get presentation
- `PATCH /api/presentations/[id]` - Update presentation
- `DELETE /api/presentations/[id]` - Delete presentation
- `GET /api/credits` - Get user credits
- `GET /api/share/[shareId]` - Get public presentation

## Environment Variables

Required:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `ANTHROPIC_API_KEY`

Optional:
- `OPENAI_API_KEY`
- `DEFAULT_AI_PROVIDER`

## Support & Resources

- 📖 [Full Documentation](README.md)
- 🚀 [Deployment Guide](DEPLOYMENT.md)
- ✨ [Feature Specifications](FEATURES.md)
- 💬 GitHub Issues for questions
- 📧 Contact for support

---

**Setup Time**: 5 minutes
**First Presentation**: 30 seconds after setup
**Learning Curve**: Easy

Happy building! 🎉
