/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#020804',
        darkCard: '#06120c',
        darkBorder: 'rgba(16, 185, 129, 0.15)',
        lightBg: '#f0fdf4',
        lightCard: '#ffffff',
        lightBorder: 'rgba(16, 185, 129, 0.1)',
        brandGreen: '#10b981',
        brandMint: '#00f5d4',
        brandGlow: 'rgba(16, 185, 129, 0.25)',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 25s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 30s linear infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' }
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(16, 185, 129, 0.2), 0 0 20px rgba(16, 185, 129, 0.1)' },
          '50%': { boxShadow: '0 0 20px rgba(16, 185, 129, 0.5), 0 0 35px rgba(16, 185, 129, 0.3)' }
        }
      }
    },
  },
  plugins: [],
}
