/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#07090D',
        'deep-graphite': '#10141B',
        graphite: '#171C24',
        slate: '#202733',
        mist: '#8993A4',
        silver: '#D9DEE7',
        white: '#F5F7FA',
        // Accents
        'electric-blue': '#2563EB',
        'aurora-violet': '#7C3AED',
        'soft-cyan': '#06B6D4',
        titanium: '#94A3B8',
        // Semantic
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        focus: '#3B82F6',
      },
      fontFamily: {
        sans: ['"Geist Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

