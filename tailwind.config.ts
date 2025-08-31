import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "fuel-gradient": "linear-gradient(135deg, #000000 0%, #1a1a1a 25%, #0d4d0d 75%, #00ff00 100%)",
        "ethanol-gradient": "linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)",
      },
      colors: {
        fuel: {
          dark: "#000000",
          gray: "#1a1a1a", 
          green: {
            dark: "#0d4d0d",
            DEFAULT: "#00ff00",
            light: "#10b981"
          }
        },
        ethanol: {
          dark: "#064e3b",
          DEFAULT: "#047857",
          light: "#10b981"
        }
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "pulse-green": "pulseGreen 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseGreen: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;