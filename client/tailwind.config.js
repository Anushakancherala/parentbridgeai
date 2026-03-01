module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e6ebff',
          200: '#c7d9ff',
          300: '#a8c7ff',
          400: '#6d9cff',
          500: '#3b71ff',
          600: '#2553e6',
          700: '#1a3bb8',
          800: '#122d8a',
          900: '#0c1f5c',
        },
        secondary: {
          50: '#f5f0ff',
          100: '#ebe6ff',
          200: '#d4c7ff',
          300: '#bda8ff',
          400: '#956dff',
          500: '#7c3aed',
          600: '#6c2bd9',
          700: '#5a1fb8',
          800: '#47148a',
          900: '#350c5c',
        },
      },
      backgroundImage: {
        'gradient-soft': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-warm': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      },
      backdropBlur: {
        md: '12px',
      },
    },
  },
  plugins: [],
}
