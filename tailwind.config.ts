import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: 'var(--navy)',
            light: 'var(--navy-light)',
            dark: 'var(--navy-dark)',
          },
          orange: {
            DEFAULT: 'var(--orange)',
            hover: 'var(--orange-hover)',
            light: 'var(--orange-light)',
          },
          blue: {
            DEFAULT: 'var(--blue)',
            hover: 'var(--blue-hover)',
            light: 'var(--blue-light)',
          },
          white: 'var(--white)',
          gray: {
            DEFAULT: 'var(--gray)',
            light: 'var(--gray-light)',
            border: 'var(--gray-border)',
            dark: 'var(--gray-dark)',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      boxShadow: {
        'brand-card': 'var(--shadow-card)',
        'brand-elevated': 'var(--shadow-elevated)',
        'brand-orange': 'var(--shadow-orange)',
        'brand-blue': 'var(--shadow-blue)',
      },
      maxWidth: {
        container: 'var(--container-max)',
      },
      minHeight: {
        touch: 'var(--touch-target-min)',
      },
      minWidth: {
        touch: 'var(--touch-target-min)',
      },
    },
  },
  plugins: [],
};

export default config;
