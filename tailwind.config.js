/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFB',
          100: '#FAF8F5',
          200: '#F5F0E8',
          300: '#EFE8DC',
          400: '#E5DCCF',
          500: '#D5C8B5',
        },
        champagne: {
          light: '#F8F4EC',
          DEFAULT: '#EFE7DA',
          dark: '#E2D5C3',
        },
        blush: {
          light: '#FDF2F2',
          100: '#FAE6E7',
          DEFAULT: '#E8A5A5',
          dark: '#CF7B83',
          deep: '#B25D66',
        },
        sage: {
          light: '#F1F5EE',
          100: '#E3EDE0',
          DEFAULT: '#9AA887',
          dark: '#7D8D69',
        },
        lavender: {
          light: '#F5F3FA',
          100: '#EAE5F3',
          DEFAULT: '#C3B6DB',
          dark: '#9A86BE',
        },
        espresso: {
          DEFAULT: '#2A2523',
          light: '#423B37',
          muted: '#6E645E',
          soft: '#9C9088',
        },
        paper: {
          DEFAULT: '#FFFDF9',
          card: '#FAF6F0',
          hover: '#F5EFE6',
          sticky: '#FEF8DD',
          kraft: '#EBE0D0',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        handwritten: ['"Caveat"', 'cursive'],
        journal: ['"Reenie Beanie"', 'cursive'],
      },
      boxShadow: {
        'scrapbook': '0 4px 20px -2px rgba(42, 37, 35, 0.08), 0 2px 6px -1px rgba(42, 37, 35, 0.04)',
        'polaroid': '0 10px 25px -5px rgba(42, 37, 35, 0.12), 0 8px 10px -6px rgba(42, 37, 35, 0.06)',
        'polaroid-hover': '0 20px 35px -10px rgba(42, 37, 35, 0.18), 0 10px 15px -5px rgba(42, 37, 35, 0.08)',
        'tape': '0 1px 3px rgba(0,0,0,0.12)',
        'soft-glow': '0 0 25px rgba(232, 165, 165, 0.25)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite alternate',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      }
    },
  },
  plugins: [],
}

