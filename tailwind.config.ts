import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: "#f8ebbf",
          200: "#f3dc97",
          300: "#e1ba63",
          400: "#c89d42",
          500: "#b6852d",
          600: "#8d6317"
        },
        ink: "#040404"
      },
      boxShadow: {
        glow: "0 0 45px rgba(228, 188, 94, 0.18)",
        edge: "0 0 0 1px rgba(255,255,255,0.08) inset, 0 20px 80px rgba(0,0,0,0.45)"
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "gold-radial": "radial-gradient(circle at center, rgba(228,188,94,0.22), rgba(228,188,94,0.06) 34%, rgba(0,0,0,0) 70%)",
        vignette: "radial-gradient(circle at center, rgba(0,0,0,0) 36%, rgba(0,0,0,0.58) 100%)"
      },
      letterSpacing: {
        luxe: "0.18em"
      }
    }
  },
  plugins: []
};

export default config;
