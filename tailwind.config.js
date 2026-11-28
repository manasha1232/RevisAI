/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F7F3',
        card: '#FFFFFF',
        'card-foreground': '#172B3A',
        primary: {
          DEFAULT: '#397D78',
          hover: '#2D6662',
          light: '#EBF4F3',
          dark: '#1E4744',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#71808B',
          light: '#94A3B8',
          foreground: '#172B3A',
        },
        border: '#E6E7E3',
        subtle: '#F1F2ED',
        warning: {
          DEFAULT: '#C28A37',
          light: '#FEF6E9',
          foreground: '#8A5D19',
        },
        critical: {
          DEFAULT: '#B75D59',
          light: '#FDF2F2',
          foreground: '#822724',
        },
        paper: {
          50: '#FAF9F6',
          100: '#F4F2EC',
          200: '#E8E5DC',
          300: '#D5D0C3',
          800: '#2A3035',
          900: '#172B3A',
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', 'monospace'],
      },
      borderRadius: {
        academic: '10px',
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(23, 43, 58, 0.04), 0 1px 2px rgba(23, 43, 58, 0.02)',
        card: '0 2px 8px -2px rgba(23, 43, 58, 0.06), 0 1px 4px -1px rgba(23, 43, 58, 0.04)',
        elevation: '0 8px 24px -4px rgba(23, 43, 58, 0.08), 0 4px 12px -2px rgba(23, 43, 58, 0.04)',
      }
    },
  },
  plugins: [],
}
