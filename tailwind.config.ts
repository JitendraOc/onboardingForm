import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  prefix: 'oca-',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'white-200': '#E6E8EC',
        'black-100': '#353945',
        'black-150': '#e5e7eb',
        'black-200': '#777E90',
        'black-300': '#B1B5C3',
        'black-400': '#F4F5F6',
        'black-450': '#000000',
        'black-500': '#081228',
        'black-600': '#E6E8EC',
        'black-700': '#aaaaaa',
        'black-750': '#23262f',
        'black-800': '#dbdbdb',
        'black-850': '#D9D9D9',
        'black-900': '#555555',
        'black-950': '#c4c4c4',
        'blue': '#3359A7',
        'blue-100':'#335aa8',
        'blue-200': '#EDF8FF',
        'blue-300': '#040711',
        'secondary': '#EEF4FF',
        'pink': '#EE398F',
        'deep-blue': '#14213f',
        'deep-purple': '#5f1839',
        'mask-dark': '#091727',
        'yellow': '#f7cf3d',
        'yellow-100': '#fcc229',
        'turquoise': '#43c2ca',
        'red': '#fc0019',
        'cream': '#FDF9C9',
        'success': '#469C4A',
        'pending': '#EFB041',
        'regal-blue': '#EE389F4D',
        'regal-pink': '#3563E94D',
        'lavender-blue': '#f5f7fb',
        'lavendar-lite': '#e9eeff',
        'lavendar-dark': '#bacffc',
        'green': '#00bf77',
        'gemini-color': '#4285F4',
        
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      boxShadow: {
        '3xl': '0px 4px 40px 2px #0000001F',
        'bottom-right': '30px 37px 60px 0px #3563E91A',
        'button-shadow': '0px 0px 7px 0px #FFFFFF',
        'filter-box-shadow': '0px 2.9px 14.5px 0px #0000001A'
      },
      backgroundImage: {
        'gradient-bottom-right': 'linear-gradient(to bottom right, rgba(201, 204, 228, 0) -10.72%, rgba(238, 57, 143, 0.1) 27.02%, rgba(51, 89, 167, 0.4) 99.38%);',
        'gradient-top-left': 'linear-gradient(to top left, rgba(201, 204, 228, 0) -10.72%, rgba(238, 57, 143, 0.1) 27.02%, rgba(51, 89, 167, 0.4) 99.38%);',
        'referal-gradient': 'linear-gradient(90deg, #5558FF 0%, #EE398F 100%)',
      },
      height: {
        75: '300px',
        150: '600px'
      },
      transitionTimingFunction: {
        'custom-ease': 'cubic-bezier(.33,.04,.63,.93)',
      },
      transitionDuration: {
        '400': '400ms',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        code: ['monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        drawerFromRight: {
          from: { right: '-100%' },
          to: { right: '0' },
        },
        drawerFromLeft: {
          from: {left: '-100%'},
          to :{left: '0'}
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-250px * 7))' },
        },
        certifierScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        drawerFromRight: 'drawerFromRight 0.5s ease-out',
        drawerFromLeft: 'drawerFromLeft 0.5s ease-out',
        scroll: 'scroll 20s linear infinite',
        certifierScroll: 'certifierScroll 5s linear infinite',
      },
      zIndex: {
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
