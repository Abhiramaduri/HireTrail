/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#FFFFFF',
          obsidian: '#131112',
          azure: '#279AF1',
          azureHover: '#1982D6',
          azureDark: '#0D6EC4',
          azureTint: '#EAF5FE',
        },
        wine: {
          deep: '#131112',
          burgundy: '#279AF1',
          hover: '#1982D6',
          tint: '#EAF5FE',
          light: '#D6ECFD',
        },
        sand: {
          canvas: '#FFFFFF',
          surface: '#F7FAFD',
          card: '#FFFFFF',
          border: '#E3E8EE',
          muted: '#CBD5E1',
          accent: '#EAF5FE',
        },
        ink: {
          charcoal: '#131112',
          muted: '#4A4849',
          subtle: '#6E6C6D',
        },
        status: {
          success: '#1E7E55',
          warning: '#B57614',
          error: '#C53030',
          info: '#279AF1',
        }
      },
      fontFamily: {
        sans: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        serif: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        display: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'wine-sm': '0 4px 20px -2px rgba(19, 17, 18, 0.06)',
        'wine-md': '0 10px 30px -10px rgba(39, 154, 241, 0.16)',
        'wine-lg': '0 20px 40px -15px rgba(19, 17, 18, 0.18)',
        'wine-glow': '0 0 25px rgba(39, 154, 241, 0.28)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
}
