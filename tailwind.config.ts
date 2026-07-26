import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1180px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        primary: 'hsl(var(--primary))',
        'primary-foreground': 'hsl(var(--primary-foreground))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.12)',
        glow: '0 0 34px rgba(6, 182, 212, 0.24)',
      },
      keyframes: {
        gearSpin: {
          to: { transform: 'rotate(360deg)' },
        },
        piston: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(26px)' },
        },
        dash: {
          to: { strokeDashoffset: '0' },
        },
      },
      animation: {
        'gear-slow': 'gearSpin 18s linear infinite',
        'gear-reverse': 'gearSpin 14s linear infinite reverse',
        piston: 'piston 2.7s ease-in-out infinite',
        dash: 'dash 2.4s ease-out forwards',
      },
    },
  },
  plugins: [animate],
} satisfies Config;
