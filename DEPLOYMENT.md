# Deployment Guide

## Quick Start

The fastest way to deploy this application is using Vercel. Follow this guide for a production deployment in under 10 minutes.

## Prerequisites

Before deploying, ensure you have:

1. ✅ GitHub account
2. ✅ Vercel account (free tier is fine)
3. ✅ Clerk account (free tier)
4. ✅ Supabase account (free tier)
5. ✅ Anthropic API key (paid)
6. ✅ OpenAI API key (optional, paid)

## Step-by-Step Deployment

### 1. Prepare Your Repository

```bash
# Ensure all changes are committed
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Set Up Supabase Database

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Wait for database provisioning (~2 minutes)
4. Go to SQL Editor
5. Copy and paste the following schema:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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

-- Indexes for better performance
CREATE INDEX idx_presentations_user_id ON presentations(user_id);
CREATE INDEX idx_presentations_share_id ON presentations(share_id);
CREATE INDEX idx_presentations_created_at ON presentations(created_at DESC);
CREATE INDEX idx_user_credits_user_id ON user_credits(user_id);

-- Enable Row Level Security
ALTER TABLE presentations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;

-- RLS Policies for presentations
CREATE POLICY "Users can view their own presentations or public ones"
  ON presentations FOR SELECT
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub' OR is_public = true);

CREATE POLICY "Users can insert their own presentations"
  ON presentations FOR INSERT
  WITH CHECK (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own presentations"
  ON presentations FOR UPDATE
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can delete their own presentations"
  ON presentations FOR DELETE
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

-- RLS Policies for user_credits
CREATE POLICY "Users can view their own credits"
  ON user_credits FOR SELECT
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can insert their own credits"
  ON user_credits FOR INSERT
  WITH CHECK (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

CREATE POLICY "Users can update their own credits"
  ON user_credits FOR UPDATE
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');
```

6. Run the SQL
7. Note your:
   - Project URL (e.g., `https://xxxxx.supabase.co`)
   - Anon/Public key (Settings → API → anon public)

### 3. Set Up Clerk Authentication

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Choose authentication methods (Email, Google, GitHub, etc.)
4. Go to API Keys
5. Note your:
   - Publishable Key (starts with `pk_`)
   - Secret Key (starts with `sk_`)

### 4. Get AI API Keys

**Anthropic (Required):**
1. Go to [Anthropic Console](https://console.anthropic.com)
2. Generate API key
3. Note key (starts with `sk-ant-`)

**OpenAI (Optional):**
1. Go to [OpenAI Platform](https://platform.openai.com)
2. Generate API key
3. Note key (starts with `sk-`)

### 5. Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add environment variables:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx

# AI Providers
ANTHROPIC_API_KEY=sk-ant-xxxxx
OPENAI_API_KEY=sk-xxxxx

# Optional
DEFAULT_AI_PROVIDER=claude
```

6. Click "Deploy"
7. Wait 2-3 minutes
8. Your app is live! 🎉

### 6. Configure Clerk for Production

1. Go to Clerk Dashboard → Your App
2. Navigate to "Domains"
3. Add your Vercel domain (e.g., `your-app.vercel.app`)
4. Go to "Paths"
5. Ensure these are set:
   - Sign in: `/sign-in`
   - Sign up: `/sign-up`
   - After sign in: `/dashboard`
   - After sign up: `/dashboard`

### 7. Test Your Deployment

1. Visit your deployed URL
2. Click "Sign Up"
3. Create an account
4. Go to Dashboard
5. Click "Create New Presentation"
6. Enter a topic (e.g., "AI Product Launch")
7. Select a template
8. Click "Generate"
9. Wait ~30 seconds
10. View your presentation! 🎉

## Post-Deployment Checklist

- [ ] Database schema created successfully
- [ ] Test user registration
- [ ] Test user login
- [ ] Test presentation generation
- [ ] Test presentation viewing
- [ ] Test public sharing
- [ ] Test PDF export
- [ ] Test on mobile device
- [ ] Check performance in Vercel Analytics
- [ ] Set up custom domain (optional)

## Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk public key | `pk_test_...` |
| `CLERK_SECRET_KEY` | Yes | Clerk secret key | `sk_test_...` |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL | `https://xxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key | `eyJhbG...` |
| `ANTHROPIC_API_KEY` | Yes | Anthropic API key | `sk-ant-...` |
| `OPENAI_API_KEY` | No | OpenAI API key | `sk-...` |
| `DEFAULT_AI_PROVIDER` | No | Default AI (claude/gpt4) | `claude` |

## Custom Domain Setup

### Add Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `presentations.com`)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

### Update Clerk

1. Go to Clerk Dashboard → Domains
2. Add production domain
3. Verify domain ownership

### Update Environment Variables

If needed, update any domain-specific variables in Vercel.

## Monitoring & Analytics

### Vercel Analytics

1. Go to Project → Analytics
2. View:
   - Page views
   - Unique visitors
   - Performance metrics
   - Web Vitals

### Supabase Monitoring

1. Go to Supabase Dashboard → Database
2. View:
   - Table sizes
   - Query performance
   - Connection pooling

### Clerk Analytics

1. Go to Clerk Dashboard → Analytics
2. View:
   - Active users
   - Sign-ups
   - Sign-ins

## Cost Estimation

### Free Tier (Good for testing)
- Vercel: Free (100GB bandwidth)
- Supabase: Free (500MB database, 2GB bandwidth)
- Clerk: Free (10,000 MAU)
- Anthropic: $5-20/month (based on usage)
- **Total: ~$5-20/month**

### Small Scale (~1,000 users)
- Vercel: Free
- Supabase: $25/month (Pro plan)
- Clerk: Free
- Anthropic: $50-100/month
- **Total: ~$75-125/month**

### Medium Scale (~10,000 users)
- Vercel: $20/month (Pro)
- Supabase: $25/month
- Clerk: Free
- Anthropic: $200-500/month
- **Total: ~$245-545/month**

## Troubleshooting

### Build Failures

**Error: Module not found**
```bash
npm install
git add .
git commit -m "Update dependencies"
git push
```

**Error: Environment variables missing**
- Check all required env vars are set in Vercel
- Ensure no typos in variable names

### Runtime Errors

**Clerk authentication not working**
- Verify domain is added in Clerk Dashboard
- Check publishable key matches environment
- Clear browser cookies and try again

**Database connection failed**
- Verify Supabase URL and key
- Check database schema is created
- Ensure RLS policies are correct

**AI generation failing**
- Verify Anthropic API key is valid
- Check API key has credits
- Review error logs in Vercel

### Performance Issues

**Slow page loads**
- Enable Vercel Edge Network
- Optimize images
- Check Supabase query performance

**Slow AI generation**
- This is normal (20-30 seconds)
- Claude/GPT-4 processing time
- Consider adding loading state improvements

## Scaling Considerations

### Database Optimization
- Add database indexes for frequently queried fields
- Enable Supabase connection pooling
- Consider read replicas for high traffic

### Caching
- Implement Redis for session caching
- Cache AI responses for common topics
- Use Vercel Edge caching

### Rate Limiting
- Add rate limiting middleware
- Implement per-user quotas
- Use Vercel Edge Config for limits

### Monitoring
- Set up error tracking (Sentry)
- Add performance monitoring (LogRocket)
- Configure uptime monitoring (UptimeRobot)

## Security Hardening

### Production Checklist
- [ ] Enable Vercel IP restrictions (Enterprise)
- [ ] Set up Clerk Multi-Factor Authentication
- [ ] Configure Supabase SSL enforcement
- [ ] Add rate limiting middleware
- [ ] Enable CORS restrictions
- [ ] Set up DDoS protection
- [ ] Configure security headers
- [ ] Enable audit logging

### Security Headers

Add to `next.config.js`:

```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        }
      ]
    }
  ]
}
```

## Backup Strategy

### Database Backups
- Supabase auto-backups (daily)
- Export critical data weekly
- Store backups in separate location

### Code Backups
- GitHub repository (primary)
- Local clones (secondary)
- Tagged releases for versions

## Support

For deployment issues:
1. Check Vercel deployment logs
2. Review Supabase database logs
3. Check Clerk session logs
4. Review application logs
5. Open GitHub issue if needed

---

**Deployment Time**: 10-15 minutes
**Difficulty**: Easy
**Cost**: $5-20/month (starting)
