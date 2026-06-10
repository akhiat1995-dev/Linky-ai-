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
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
          950: '#1E1B4B',
          DEFAULT: '#4F46E5',
          hover: '#6366F1',
          light: '#EEF2FF',
        },
        accent: {
          DEFAULT: '#4F46E5',
          hover: '#6366F1',
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#0B1121',
          card: '#F8FAFC',
        },
        premium: {
          navy: '#0B1121',
          slate: '#1E293B',
          graphite: '#334155',
          mist: '#F1F5F9',
          pearl: '#F8FAFC',
          ink: '#0F172A',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(circle at 20% 50%, rgba(79,70,229,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.04) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(79,70,229,0.03) 0%, transparent 50%)',
        'gradient-mesh-dark': 'radial-gradient(circle at 20% 50%, rgba(79,70,229,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(79,70,229,0.06) 0%, transparent 50%)',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(79,70,229,0.12), transparent)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)',
        'premium-gradient': 'linear-gradient(135deg, #0B1121 0%, #1E293B 50%, #334155 100%)',
        'premium-gradient-light': 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 50%, #FFFFFF 100%)',
        'premium-cta': 'linear-gradient(135deg, #4338CA 0%, #4F46E5 50%, #6366F1 100%)',
        'mesh-pattern': 'url("data:image/svg+xml,%3Csvg width=60 height=60 viewBox=0 0 60 60 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%234F46E5%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.07)',
        'card-hover': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        'card-premium': '0 25px 50px -12px rgb(0 0 0 / 0.12)',
        'premium': '0 10px 15px -3px rgba(79,70,229,0.08), 0 4px 6px -4px rgba(79,70,229,0.05)',
        'premium-lg': '0 20px 25px -5px rgba(79,70,229,0.12), 0 8px 10px -6px rgba(79,70,229,0.08)',
        'premium-xl': '0 30px 60px -15px rgba(79,70,229,0.15)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.06)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.08)',
        'inner-glow': 'inset 0 2px 4px 0 rgba(255,255,255,0.05)',
        'premium-card': '0 4px 12px rgba(11, 17, 33, 0.05), 0 1px 3px rgba(11, 17, 33, 0.03)',
        'premium-card-hover': '0 12px 40px rgba(11, 17, 33, 0.1), 0 4px 12px rgba(11, 17, 33, 0.05)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'premium-float': 'premiumFloat 8s ease-in-out infinite',
        'premium-shimmer': 'premiumShimmer 4s ease-in-out infinite',
        'mesh-drift': 'meshDrift 20s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        premiumFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(1deg)' },
          '66%': { transform: 'translateY(5px) rotate(-0.5deg)' },
        },
        premiumShimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        meshDrift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
