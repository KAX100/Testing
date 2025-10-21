# AI Presentation Generator

A full-stack SaaS application that generates stunning card-based presentations using AI (Claude/GPT-4). Users describe a topic, and AI creates professional slides instantly.

## Features

### 13 Card Types
1. **Hero** - Animated opening slide
2. **Title** - Simple title slides
3. **Content** - Bullet point slides
4. **Split** - Two-column layout
5. **Quote** - Testimonials and quotes
6. **Stats** - Four key metrics display
7. **Big Number** - Single large metric
8. **Grid** - 2x2 features grid
9. **Timeline** - Event timeline
10. **Comparison** - Before/After comparison
11. **Process** - Step-by-step process with arrows
12. **Image** - Visual placeholder slides
13. **Closing** - Call to action slide

### 6 Professional Templates
- **Business Pitch** - For business proposals and investor decks
- **Startup Pitch** - Perfect for startup pitches and demos
- **Product Launch** - Showcase new products and features
- **Educational** - Teaching and training presentations
- **Sales Deck** - Win clients with compelling sales decks
- **Report** - Data-driven reports and analytics

### User Features
- AI generation in ~30 seconds
- 3 free presentations per user
- Credit system tracking
- Public sharing with unique links
- Fullscreen presentation mode
- PDF export functionality
- Dashboard for presentation management
- Secure authentication with Clerk

## Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide React** (icons)

### Backend
- **Next.js API Routes**
- **Clerk** (authentication)
- **Supabase** (PostgreSQL database)
- **Anthropic Claude AI** (primary AI provider)
- **OpenAI GPT-4** (alternative AI provider)

### Key Libraries
- `react-hot-toast` - Notifications
- `date-fns` - Date handling
- `jspdf` - PDF export
- `html2canvas` - Canvas rendering

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Clerk account (free tier available)
- Supabase account (free tier available)
- Anthropic API key (for Claude)
- OpenAI API key (for GPT-4, optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Testing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Fill in your environment variables:
   - Get Clerk keys from https://dashboard.clerk.com
   - Get Supabase credentials from https://supabase.com/dashboard
   - Get Anthropic API key from https://console.anthropic.com
   - Get OpenAI API key from https://platform.openai.com (optional)

4. **Set up Supabase database**

   Run the following SQL in your Supabase SQL Editor:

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
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to http://localhost:3000

## Project Structure

```
/
├── app/
│   ├── api/
│   │   ├── generate/          # AI generation endpoint
│   │   ├── presentations/     # CRUD for presentations
│   │   ├── credits/          # Credit management
│   │   └── share/            # Public sharing
│   ├── dashboard/            # User dashboard
│   ├── presentation/[id]/    # Presentation viewer
│   ├── share/[shareId]/      # Public share page
│   ├── layout.tsx            # Root layout with Clerk
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── components/
│   ├── cards/                # 13 card type components
│   ├── presentation/         # Presentation viewer
│   └── ui/                   # Reusable UI components
├── lib/
│   ├── ai/
│   │   ├── claude.ts         # Claude AI integration
│   │   └── openai.ts         # OpenAI GPT-4 integration
│   ├── db/
│   │   └── supabase.ts       # Supabase client
│   ├── templates.ts          # Template definitions
│   └── utils.ts              # Utility functions
├── types/
│   └── index.ts              # TypeScript types
└── middleware.ts             # Clerk authentication middleware
```

## Usage

### Creating a Presentation

1. Sign up/Sign in with Clerk
2. Click "Create New Presentation"
3. Enter your topic
4. Choose a template (Business Pitch, Startup Pitch, etc.)
5. Select AI provider (Claude or GPT-4)
6. Click "Generate" (uses 1 credit)
7. Wait ~30 seconds for AI generation
8. View and present your slides!

### Presentation Controls

- **Arrow Keys** or **Space** - Navigate slides
- **Escape** - Exit fullscreen
- **Fullscreen Button** - Enter fullscreen mode
- **Export PDF** - Download as PDF

### Sharing

1. Click the Share button on any presentation
2. Makes presentation public
3. Copies share link to clipboard
4. Share the link with anyone!

## API Routes

### POST /api/generate
Generate a new presentation using AI.

**Request:**
```json
{
  "topic": "Revolutionary AI Product",
  "template": "startup-pitch",
  "aiProvider": "claude",
  "additionalContext": "Optional context"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "presentationId": "uuid",
    "cards": [...],
    "creditsUsed": 1,
    "remainingCredits": 2
  }
}
```

### GET /api/presentations
Get all user presentations.

### GET /api/presentations/[id]
Get a specific presentation.

### PATCH /api/presentations/[id]
Update a presentation.

### DELETE /api/presentations/[id]
Delete a presentation.

### GET /api/credits
Get user's credit balance.

### GET /api/share/[shareId]
Get a public presentation (no auth required).

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

This is a standard Next.js 14 app and can be deployed to:
- Netlify
- Railway
- Render
- AWS Amplify
- Any Node.js hosting

## Environment Variables

See `.env.example` for all required environment variables.

**Required:**
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `ANTHROPIC_API_KEY` (for Claude)

**Optional:**
- `OPENAI_API_KEY` (for GPT-4 alternative)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

## Credits

- **AI Providers**: Anthropic Claude & OpenAI GPT-4
- **Authentication**: Clerk
- **Database**: Supabase
- **Framework**: Next.js by Vercel
- **Icons**: Lucide React
- **Animations**: Framer Motion

---

Built with ❤️ using Next.js, TypeScript, and AI
