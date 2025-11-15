import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background colors
        bg: {
          void: '#000000',
          deep: '#0a0a0f',
          mid: '#141420',
          soft: '#1a1a2e',
        },
        // Glass morphism
        glass: {
          1: 'rgba(20, 20, 32, 0.4)',
          2: 'rgba(30, 30, 50, 0.5)',
          3: 'rgba(40, 40, 60, 0.6)',
          input: 'rgba(15, 15, 25, 0.8)',
        },
        // Border colors
        'border-glass': {
          light: 'rgba(100, 100, 140, 0.15)',
          medium: 'rgba(120, 120, 160, 0.25)',
        },
        // Accent colors
        accent: {
          azure: '#00d4ff',
          purple: '#b57aff',
          pink: '#ff007a',
          gold: '#ffc947',
          cyan: '#00fff5',
        },
        // Text colors
        text: {
          primary: '#ffffff',
          secondary: '#b8b8d1',
          tertiary: '#7e7e9a',
          disabled: '#4a4a5e',
          error: '#ff4757',
        },
        // Semantic colors
        success: '#00ff88',
        warning: '#ffc947',
        error: '#ff4757',
        info: '#00d4ff',
      },
      fontFamily: {
        sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'd1': ['64px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h1': ['48px', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        'h2': ['36px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3': ['28px', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '600' }],
        'h4': ['22px', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', letterSpacing: '0.0025em', fontWeight: '500' }],
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0.005em', fontWeight: '500' }],
        'btn-lg': ['16px', { lineHeight: '1', letterSpacing: '0.005em', fontWeight: '600' }],
        'btn-md': ['14px', { lineHeight: '1', letterSpacing: '0.005em', fontWeight: '500' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },
      boxShadow: {
        'glow-azure': '0 0 20px rgba(0, 212, 255, 0.4), 0 0 40px rgba(0, 212, 255, 0.2)',
        'glow-purple': '0 0 20px rgba(181, 122, 255, 0.4), 0 0 40px rgba(181, 122, 255, 0.2)',
        'glow-pink': '0 0 20px rgba(255, 0, 122, 0.4), 0 0 40px rgba(255, 0, 122, 0.2)',
        'glow-primary': '0 0 20px rgba(0, 212, 255, 0.5)',
        'glow-outline-azure': '0 0 0 2px rgba(0, 212, 255, 0.3), 0 0 15px rgba(0, 212, 255, 0.3)',
        'glow-outline-purple': '0 0 0 2px rgba(181, 122, 255, 0.3), 0 0 15px rgba(181, 122, 255, 0.3)',
        'glow-outline-error': '0 0 0 2px rgba(255, 71, 87, 0.3), 0 0 15px rgba(255, 71, 87, 0.3)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'plasma-bg': 'radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(181, 122, 255, 0.08) 0%, transparent 50%)',
        'rainbow-edge': 'linear-gradient(135deg, #00d4ff, #b57aff, #ff007a)',
        'holographic': 'linear-gradient(90deg, #00d4ff 0%, #b57aff 25%, #ff007a 50%, #ffc947 75%, #00fff5 100%)',
        'deep-user': 'linear-gradient(135deg, #1a1a2e, #2d2d44)',
        'card-hover': 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(181, 122, 255, 0.1))',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'particle': 'particle 3s ease-in-out infinite',
        'border-pulse': 'borderPulse 2s ease-in-out infinite',
        'holographic': 'holographic 15s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        particle: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.3' },
          '50%': { transform: 'translateY(-20px) scale(1.2)', opacity: '0.6' },
        },
        borderPulse: {
          '0%, 100%': { borderColor: 'rgba(0, 212, 255, 0.3)' },
          '50%': { borderColor: 'rgba(0, 212, 255, 0.6)' },
        },
        holographic: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
    },
  },
  plugins: [],
};

export default config;
