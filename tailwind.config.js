/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f5f6fc',
          100: '#ebeefa',
          200: '#dbe0f5',
          300: '#c0c9ee',
          400: '#a3aee5',
          500: '#9da0d7', // Lavender
          600: '#7d80bf',
          700: '#6467a6',
          800: '#4d508c',
          900: '#3c3e73',
          950: '#26284a',
        },
        accent: {
          50: '#fffdf2',
          100: '#fffce6',
          200: '#fff9cc',
          300: '#fff399',
          400: '#ffea66',
          500: '#fffaac', // Yellow-Cream
          600: '#e6df94',
          700: '#bfae73',
          800: '#998a54',
          900: '#73653b',
          950: '#4c4224',
        },
        pinky: {
          50: '#fef6f7',
          100: '#fdedef',
          200: '#fcdae0',
          300: '#f9bec7',
          400: '#f497a7',
          500: '#eea2af', // Soft Pink
          600: '#d68795',
          700: '#b26976',
          800: '#91535e',
          900: '#75454e',
          950: '#47252b',
        },
        tealblue: {
          50: '#f1f7f9',
          100: '#ddecf2',
          200: '#c0dae5',
          300: '#93bdd0',
          500: '#35738c', // Teal-Blue
          600: '#2a5d73',
          700: '#224b5c',
          800: '#1b3c4a',
          900: '#16313d',
          950: '#0c1c24',
        },
        darkteal: {
          50: '#e6ecec',
          100: '#bfcfcf',
          200: '#93b0b0',
          300: '#669090',
          400: '#3e7070',
          500: '#033f40', // Dark Teal-Green
          600: '#023233',
          700: '#02292a',
          750: '#022829', // Darkest Teal (bg)
          800: '#012021',
          900: '#01191a',
          950: '#000f10',
        }
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'gradient-y': 'gradient-y 15s ease infinite',
        'gradient-xy': 'gradient-xy 15s ease infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        'blob': {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'gradient-y': {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'center top'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'center bottom'
          }
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        'gradient-xy': {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        }
      }
    },
  },
  plugins: [],
}
