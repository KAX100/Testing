# Dark Neon AI SaaS Platform

A cutting-edge AI SaaS platform featuring a stunning "Dark Neon" design system with glassmorphism, neon accents, and advanced animations.

## 🎨 Design System

This project implements a complete design blueprint inspired by modern AI interfaces with:

- **Dark Neon Theme**: Deep blacks with vibrant neon accents (azure, purple, pink, gold, cyan)
- **Glassmorphism**: Frosted glass cards with backdrop blur effects
- **Neon Glows**: Dynamic shadow and glow effects for interactive elements
- **Advanced Animations**: Particles, holographic meshes, AI orbs, and magnetic snaps
- **Typography**: Manrope font family for a clean, geometric aesthetic

## 🚀 Features

### Public Pages
- **Landing Page**: Hero section with holographic mesh, feature showcase, benefits, and CTA
- **Pricing**: Three-tier pricing cards with feature comparison
- **Contact**: Contact form with interactive glassmorphism cards

### Onboarding Flow
- **Welcome**: AI Orb introduction with particle effects
- **Use Case**: Interactive card selection with flip animations
- **Personalize**: User profile customization

### App Pages
- **Dashboard**: Stats grid, quick actions, recent documents, usage charts
- **AI Chat**: Real-time chat interface with AI responses and stardust particles
- **Sidebar Navigation**: Collapsible sidebar with smooth transitions
- **Error Pages**: Custom 404 and 500 pages with Dark Neon theme

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Manrope (Google Fonts)

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Testing
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
Testing/
├── app/                        # Next.js app directory
│   ├── app/                    # Authenticated app pages
│   │   ├── dashboard/          # Main dashboard
│   │   ├── chat/               # AI chat interface
│   │   └── layout.tsx          # App layout with sidebar
│   ├── onboarding/             # Onboarding flow
│   │   ├── welcome/
│   │   ├── use-case/
│   │   └── personalize/
│   ├── pricing/                # Pricing page
│   ├── contact/                # Contact page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── not-found.tsx           # 404 page
│   ├── error.tsx               # Error page
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # Core UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   ├── effects/                # Animation effects
│   │   ├── Particles.tsx
│   │   ├── AIOrb.tsx
│   │   └── HolographicMesh.tsx
│   └── layout/                 # Layout components
│       ├── Sidebar.tsx
│       └── TopBar.tsx
├── lib/
│   └── utils.ts                # Utility functions
├── design-tokens.json          # Design system tokens
├── tailwind.config.ts          # Tailwind configuration
└── package.json
```

## 🎯 Design Tokens

The design system is built on a comprehensive token system:

### Colors
- **Background**: void, deep, mid, soft
- **Glass**: 4 opacity levels for glassmorphism
- **Accent**: azure, purple, pink, gold, cyan
- **Text**: primary, secondary, tertiary, disabled
- **Semantic**: success, warning, error, info

### Typography
- **Display**: 64px (D1)
- **Headings**: 48px (H1) to 22px (H4)
- **Body**: 18px (lg), 16px (md), 14px (sm)
- **Caption**: 12px
- **Buttons**: 16px (lg), 14px (md)

### Effects
- **Glow**: Azure, purple, pink variants
- **Gradients**: Plasma, rainbow, holographic
- **Animations**: Pulse, float, shimmer, particles

## 🎨 Component Variants

### Button
- **Variants**: Primary (rainbow gradient), Secondary (glass), Tertiary (transparent)
- **Sizes**: Large, Medium
- **States**: Default, Hover, Active, Disabled, Loading

### Card
- **Variants**: Default, Feature (hover effects), Interactive (3D tilt), Onboarding (flip animation)
- **Effects**: Glass morphism, glow outlines, particles

### Input
- **States**: Default, Active (azure glow), Error (red glow)
- **Features**: Floating labels, error messages, smooth transitions

## 🌟 Key Features

1. **Glassmorphism Effects**: Frosted glass cards with backdrop blur
2. **Neon Glows**: Dynamic shadow effects on interactive elements
3. **Particle System**: Ambient particles for depth and atmosphere
4. **AI Orb**: Animated pulsing orb with internal filaments
5. **Holographic Mesh**: Neural network visualization with flowing data
6. **3D Card Effects**: Perspective transforms on hover
7. **Magnetic Snap**: Spring animations for smooth interactions
8. **Typewriter Effect**: Animated text reveals
9. **Circuit Lines**: Animated SVG paths for data flow visualization
10. **Smooth Transitions**: All interactions use cubic-bezier easing

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Collapsible sidebar for mobile
- Responsive grid layouts

## 🎭 Animations

Built with Framer Motion for smooth, performant animations:

- **Page Transitions**: Fade and slide effects
- **Card Flips**: 3D rotation on selection
- **Hover Effects**: Scale, glow, and elevation
- **Loading States**: Shimmer and pulse animations
- **Particles**: Floating ambient particles
- **AI Orb**: Multi-layer pulsing animation

## 🔧 Customization

### Modify Colors
Edit `tailwind.config.ts` and `design-tokens.json`:

```typescript
colors: {
  accent: {
    azure: '#00d4ff',  // Change to your brand color
    purple: '#b57aff',
    // ...
  }
}
```

### Add New Components
Follow the established patterns in `components/ui/`:

```tsx
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const MyComponent = ({ className, ...props }) => {
  return (
    <motion.div
      className={cn('glass-card', className)}
      whileHover={{ scale: 1.02 }}
      {...props}
    />
  );
};
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Other Platforms
```bash
npm run build
npm start
```

## 📄 License

MIT License - feel free to use this design system in your projects!

## 🙏 Acknowledgments

- Design inspired by modern AI interfaces and cyberpunk aesthetics
- Built with Next.js, Tailwind CSS, and Framer Motion
- Manrope font by Mikhail Sharanda

---

**Built with ❤️ using the Dark Neon design system**
