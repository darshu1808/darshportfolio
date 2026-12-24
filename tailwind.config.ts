import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          lando: "#D2FF00",
          hover: "#C4EE00",
          glow: "#D1FF00",
        },
        canvas: {
          DEFAULT: "#F5F5F0",
          soft: "#EFEFE9",
          white: "#FAFBF8",
        },
        ink: {
          DEFAULT: "#111112",
          dark: "#141812",
          olive: "#1D201B",
          muted: "#555550",
          border: "#333333",
        },
        dark: "#141812",
        "dark-alt": "#1D201B",
        paper: {
          DEFAULT: "#F5F5F0",
          sand: "#EAEAE2",
          muted: "#DFDFD6",
        },
        accent: {
          blue: "#D2FF00",
          purple: "#141812",
          silver: "#111112",
          lime: "#D2FF00",
          ink: "#111112",
        },
        brand: {
          50: "#EEF2FC",
          100: "#DCE5F9",
          200: "#B8CAF3",
          300: "#8FAEEB",
          400: "#5D8CE1",
          500: "#3156D3",
          600: "#2745AD",
          700: "#233F9D",
          800: "#1A2F75",
          900: "#101D4B",
          DEFAULT: "#3156D3",
          dark: "#233F9D",
        },
      },
      fontFamily: {
        sans: ['"Mona Sans"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['"Mona Sans"', '"Inter"', 'sans-serif'],
        condensed: ['"Mona Sans"', '"Inter"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
        script: ['"Caveat"', 'cursive'],
        mono: ['"Mona Sans"', '"Inter"', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
