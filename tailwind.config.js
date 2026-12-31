/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17262E',
        'ink-soft': '#2A3B44',
        body: '#4C5B63',
        muted: '#5E6D74',
        paper: '#FAF9F6',
        surface: '#FFFFFF',
        line: '#E3E1DA',
        accent: '#1F5A53',
        'accent-hover': '#184943',
        'accent-tint': '#EBF2F0',
        night: '#142126',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
      },
      maxWidth: {
        container: '72rem',
      },
      boxShadow: {
        frame: '0 18px 45px -28px rgba(20, 33, 38, 0.28)',
      },
    },
  },
  plugins: [],
};
