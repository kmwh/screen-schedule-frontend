/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b',
        foreground: '#f8fafc',
        card: '#18181b',
        'card-foreground': '#f8fafc',
        primary: '#3b82f6',
        'primary-foreground': '#ffffff',
        muted: '#27272a',
        'muted-foreground': '#a1a1aa',
        border: '#27272a',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'Cambria', 'serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'Consolas', 'monospace'],
        gothic: ['Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
