// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        dark: {
          bg: '#050414',
          'bg-secondary': '#0d081f',
          'bg-card': '#111827',
          text: '#ffffff',
          'text-secondary': '#9ca3af',
          'text-muted': '#6b7280',
          accent: '#8245ec',
          'accent-hover': '#9333ea',
          border: '#374151',
        },
        // Light theme colors
        light: {
          bg: '#f8fafc',
          'bg-secondary': '#ffffff',
          'bg-card': '#ffffff',
          text: '#1e293b',
          'text-secondary': '#475569',
          'text-muted': '#64748b',
          accent: '#7c3aed',
          'accent-hover': '#6d28d9',
          border: '#e2e8f0',
        },
      },
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      backgroundImage: {
        'skills-gradient': 'linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%)',
        'skills-gradient-light': 'linear-gradient(38.73deg, rgba(124, 58, 237, 0.08) 0%, rgba(124, 58, 237, 0) 50%), linear-gradient(141.27deg, rgba(59, 130, 246, 0) 50%, rgba(59, 130, 246, 0.08) 100%)',
      },
    },
  },
  plugins: [],
};
