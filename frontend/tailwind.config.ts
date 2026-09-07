import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* GovProcure Brand Colors */
        "french-blue": {
          DEFAULT: "#3d3b8e",
          50: "#ededf8",
          100: "#d0d0ef",
          200: "#a9a7e0",
          300: "#8280d0",
          400: "#6260bf",
          500: "#3d3b8e",
          600: "#302e72",
          700: "#242258",
          800: "#18163e",
          900: "#0c0b26",
        },
        glaucous: {
          DEFAULT: "#6883ba",
          50: "#eef2f9",
          100: "#d4def1",
          200: "#b0c0e5",
          300: "#8ca2d9",
          400: "#6883ba",
          500: "#506ca6",
          600: "#3d5690",
          700: "#2d4073",
          800: "#1d2b56",
          900: "#0e1538",
        },
        "sweet-peony": {
          DEFAULT: "#e072a4",
          50: "#fef0f6",
          100: "#fcd8ea",
          200: "#f9b0d4",
          300: "#f088be",
          400: "#e072a4",
          500: "#d05a8e",
          600: "#b94278",
          700: "#962d60",
          800: "#731e48",
          900: "#500e30",
        },
        celadon: {
          DEFAULT: "#b0e298",
          50: "#f0fce8",
          100: "#d8f5c4",
          200: "#b0e298",
          300: "#90d474",
          400: "#70c450",
          500: "#54b034",
          600: "#3e8c24",
          700: "#2c6816",
          800: "#1a440a",
          900: "#0a2002",
        },
        "bright-snow": "#f9f9f9",
        /* Keep as utility */
        brand: {
          primary: "#3d3b8e",
          secondary: "#6883ba",
          accent: "#e072a4",
          success: "#b0e298",
          snow: "#f9f9f9",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Outfit", "system-ui", "sans-serif"],
        heading: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "monospace"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
      boxShadow: {
        "brand-sm": "0 2px 12px rgba(61, 59, 142, 0.12)",
        brand: "0 4px 24px rgba(61, 59, 142, 0.18)",
        "brand-lg": "0 8px 40px rgba(61, 59, 142, 0.25)",
        "peony-sm": "0 2px 12px rgba(224, 114, 164, 0.15)",
        peony: "0 4px 24px rgba(224, 114, 164, 0.25)",
        glass: "0 8px 32px rgba(61, 59, 142, 0.12), inset 0 1px 0 rgba(255,255,255,0.2)",
        "card-hover": "0 12px 40px rgba(61, 59, 142, 0.2)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #3d3b8e 0%, #6883ba 100%)",
        "gradient-brand-to-peony": "linear-gradient(135deg, #3d3b8e 0%, #6883ba 50%, #e072a4 100%)",
        "gradient-peony": "linear-gradient(135deg, #e072a4, #6883ba)",
        "gradient-celadon": "linear-gradient(135deg, #b0e298, #6883ba)",
        "gradient-radial-blue": "radial-gradient(ellipse at 50% 0%, rgba(61,59,142,0.15) 0%, transparent 70%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-down": "slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in": "scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        pulse: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(24px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
        "spring-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

