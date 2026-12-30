/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          elevated: 'var(--color-bg-elevated)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
        accent: {
          red: 'var(--color-accent-red)',
          neon: 'var(--color-accent-neon)',
          silver: 'var(--color-metallic-silver)',
        },
        border: {
          subtle: 'var(--color-border-subtle)',
          strong: 'var(--color-border-strong)',
        },
      },
      fontFamily: {
        display: ['"Oswald"', 'Impact', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(3.25rem, 9vw, 8.25rem)', { lineHeight: '0.92', letterSpacing: '0.02em' }],
        'display-xl': ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '0.96', letterSpacing: '0.02em' }],
        'display-lg': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '0.025em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '0.03em' }],
        'eyebrow': ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.24em' }],
      },
      maxWidth: {
        content: '90rem',
      },
      spacing: {
        'section': 'clamp(4.5rem, 10vw, 8.5rem)',
        'section-sm': 'clamp(3rem, 6vw, 5.5rem)',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backgroundImage: {
        'metallic-line':
          'linear-gradient(90deg, rgba(215, 25, 54, 0.6) 0%, rgba(217, 217, 224, 0.85) 50%, rgba(255, 42, 69, 0.6) 100%)',
        'chrome-text':
          'linear-gradient(180deg, #FFFFFF 0%, #D9D9E0 55%, #8D8894 100%)',
      },
    },
  },
  plugins: [],
};

