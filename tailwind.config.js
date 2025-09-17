/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 20% 15%)',
        surface: 'hsl(220 20% 20%)',
        primary: 'hsl(220 60% 50%)',
        accent: 'hsl(130 60% 50%)',
        'text-primary': 'hsl(220 10% 95%)',
        'text-secondary': 'hsl(220 10% 75%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'glow': '0 0 20px rgba(130, 255, 130, 0.3)',
        'glow-blue': '0 0 20px rgba(130, 180, 255, 0.3)',
        'glow-purple': '0 0 20px rgba(180, 130, 255, 0.3)',
        'glow-yellow': '0 0 20px rgba(255, 220, 130, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fill': 'fill 1s ease-in-out',
      },
      keyframes: {
        fill: {
          '0%': { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
