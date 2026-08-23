/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — "signal violet": the brand/action color.
        primary: {
          50: '#F1F0FE',
          100: '#E3E1FD',
          200: '#C7C3FB',
          300: '#A199F6',
          400: '#7B6EF0',
          500: '#5B4FE9',
          600: '#4A3FD1',
          700: '#3B32A8',
          800: '#2D2680',
          900: '#211C5E',
        },
        // Accent — "ion teal": used sparingly for AI-specific highlights.
        accent: {
          400: '#3FE0CC',
          500: '#14C9B7',
          600: '#0FA598',
        },
        // Neutral surfaces, tuned separately for light/dark rather than a plain gray scale.
        surface: {
          light: '#F7F8FB',
          'light-raised': '#FFFFFF',
          dark: '#0D0E1A',
          'dark-raised': '#171927',
        },
        border: {
          light: '#E4E7EF',
          dark: '#262940',
        },
        ink: {
          light: '#12131A',
          'light-muted': '#5C5F72',
          dark: '#E7E8F0',
          'dark-muted': '#9497AD',
        },
        success: '#1AAE6F',
        warning: '#F2A93B',
        danger: '#E5484D',
      },
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(18, 19, 26, 0.08), 0 1px 2px -1px rgba(18, 19, 26, 0.06)',
        raised: '0 8px 24px -8px rgba(18, 19, 26, 0.16)',
        'glow-primary': '0 0 0 3px rgba(91, 79, 233, 0.25)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(4px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-dot': {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: 0.4 },
          '40%': { transform: 'scale(1)', opacity: 1 },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'pulse-dot': 'pulse-dot 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
