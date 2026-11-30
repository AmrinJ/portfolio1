/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0E0E10',
        'obsidian-card': '#141417',
        'obsidian-elevated': '#1B1B1F',
        pearl: '#FAF9F7',
        alabaster: '#F3F1EC',
        ink: '#141416',
        'ink-soft': '#52525B',
        'ink-muted': '#7C7C86',
        gold: '#DEC48E',
        'gold-soft': '#F5EEDB',
        rose: '#DFB7B5',
        'rose-soft': '#F7ECEB',
        iris: '#C8BFE0',
        'iris-soft': '#F0EDF8',
        sage: '#B4C6B0',
        'sage-soft': '#EDF3EC',
        // Clean semantic aliases
        cream: '#FAF9F7',
        'cream-dark': '#F3F1EC',
        blush: '#DFB7B5',
        butter: '#DEC48E',
        lavender: '#C8BFE0',
        chocolate: '#141416',
        espresso: '#0E0E10',
        'chocolate-soft': '#52525B',
        'chocolate-muted': '#7C7C86',
        terracotta: '#C89B8B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Instrument Serif"', 'Georgia', 'serif'],
        'serif-alt': ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        widest: '0.2em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
