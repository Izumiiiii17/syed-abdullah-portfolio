/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08090D',
        surface: '#10131A',
        elevated: '#161A24',
        ink: '#F5F5F5',
        muted: '#9299A6',
        violet: {
          DEFAULT: '#8B7CFF',
          soft: 'rgba(139, 124, 255, 0.14)',
        },
        cyan: {
          DEFAULT: '#36D6C5',
          soft: 'rgba(54, 214, 197, 0.14)',
        },
        line: '#252936',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'observatory-grid':
          'linear-gradient(to right, rgba(37, 41, 54, 0.42) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 41, 54, 0.42) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [],
};
