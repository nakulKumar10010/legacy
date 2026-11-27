/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // ── Brand Palette ─────────────────────────────────
        maroon:  { DEFAULT: '#6B1A1A', 50: '#FDF2F2', 100: '#F9DEDE', 500: '#9B2626', 700: '#6B1A1A', 900: '#3D0F0F' },
        mustard: { DEFAULT: '#C49A0F', 50: '#FEFCE8', 100: '#FEF9C3', 500: '#C49A0F', 700: '#92720B', 900: '#613F0A' },
        ivory:   { DEFAULT: '#FAF6F0', 50: '#FFFEF9', 100: '#FAF6F0', 200: '#F2EBE0', 300: '#E8D9C4', 400: '#D6C4A6' },
        gold:    { DEFAULT: '#B8860B', 50: '#FEF9E7', 100: '#FDEFC3', 500: '#B8860B', 700: '#8B6508', 900: '#5C4305' },
        brown:   { DEFAULT: '#6B4226', 50: '#FDF5EF', 100: '#FAE8D9', 500: '#8B5A2B', 700: '#6B4226', 900: '#3D2113' },
        charcoal:{ DEFAULT: '#2D2D2D', 50: '#F5F5F5', 100: '#E8E8E8', 500: '#5A5A5A', 700: '#2D2D2D', 900: '#1A1A1A' },
        // convenience aliases
        brand:   { DEFAULT: '#6B1A1A', light: '#9B2626', dark: '#3D0F0F', 50: '#FDF2F2' },
        accent:  { DEFAULT: '#C49A0F', light: '#F5C518', dark: '#92720B' },
      },
      fontFamily: {
        serif:  ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans:   ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display:['"Cormorant Garamond"', 'serif'],
      },
      backgroundImage: {
        'pattern-paisley':  "url('/images/patterns/paisley.svg')",
        'pattern-mandala':  "url('/images/patterns/mandala.svg')",
        'pattern-floral':   "url('/images/patterns/floral.svg')",
      },
      animation: {
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-in':        'fadeIn 0.4s ease-out',
        'slide-down':     'slideDown 0.3s ease-out',
      },
      keyframes: {
        slideInRight: {
          '0%':   { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',    opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'card':  '0 2px 20px rgba(107,26,26,0.08)',
        'hover': '0 8px 40px rgba(107,26,26,0.15)',
        'gold':  '0 4px 20px rgba(184,134,11,0.25)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
};
