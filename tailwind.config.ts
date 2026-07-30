import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Noto Serif Devanagari"', 'serif'],
        body: ['Mukta', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      // Semantic palette. Values resolve to CSS variables so a single
      // [data-theme] switch re-themes every utility without `dark:` duplication.
      colors: {
        page: 'var(--bg)',
        card: 'var(--bg-card)',
        muted: 'var(--bg-muted)',
        line: 'var(--border)',
        'line-strong': 'var(--border-s)',
        ink: {
          DEFAULT: 'var(--text)',
          2: 'var(--text-2)',
          3: 'var(--text-3)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-h)',
          subtle: 'var(--accent-subtle)',
          solid: 'var(--accent-solid)',
        },
        urgent: { DEFAULT: 'var(--red)', subtle: 'var(--red-subtle)' },
        warn: { DEFAULT: 'var(--amber)', subtle: 'var(--amber-subtle)' },
        ok: { DEFAULT: 'var(--emerald)', subtle: 'var(--emerald-subtle)' },
      },
      // Typography scale from the redesign spec: H1 48 / H2 32 / H3 24 / H4 20
      // / body 16 / small 14 / tiny 12, with line-height baked in.
      fontSize: {
        tiny: ['0.75rem', { lineHeight: '1.5' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        body: ['1rem', { lineHeight: '1.6' }],
        'h4': ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['1.5rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h2': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h1': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
      },
      spacing: {
        nav: 'var(--nav-h)',
        // Guarantees a 44x44 minimum touch target (WCAG 2.5.5 / Apple HIG).
        touch: '2.75rem',
      },
      maxWidth: {
        shell: '1320px',
        prose: '68ch',
      },
      borderRadius: {
        card: '0.75rem',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      // Only the animations the redesign keeps: fade, shimmer, pulse, spin.
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 200ms ease-out',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
        slideUp: 'slideUp 200ms ease-out',
      },
    },
  },
  plugins: [],
}

export default config
