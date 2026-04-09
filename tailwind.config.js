/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#000000', // 纯黑背景
          accent: '#D4AF37', // 奢华暗金
          purple: '#E5E4E2', // 铂金白/亮银
          panel: '#0A0A0A', // 极暗灰面板
          border: '#2A2A2A' // 细微深灰边框
        }
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Courier New"', 'Courier', 'monospace'],
      }
    },
  },
  plugins: [],
}