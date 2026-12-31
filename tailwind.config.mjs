/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  // `.hidden` is toggled from JS via classList.toggle('hidden', bool), which the
  // content scanner cannot see. Without this the portfolio filter silently does
  // nothing because the utility is absent from the built stylesheet.
  safelist: ['hidden'],
  theme: {
    extend: {
      colors: {
        // One refined accent: deep teal-blue derived from the original sky blue.
        primary: {
          50: '#eef7f9',
          100: '#d7ecf1',
          200: '#b3d9e3',
          300: '#7fc0d1',
          400: '#45a0b8',
          500: '#1d829c',
          600: '#156b83',
          700: '#12576c',
          800: '#104758',
          900: '#0e3a49',
          950: '#082631',
        },
        ink: {
          900: '#0b1220',
          800: '#111a2c',
          700: '#1c2942',
        },
        dark: {
          bg: '#0a0f1a',
          card: '#101826',
          border: '#22304a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
