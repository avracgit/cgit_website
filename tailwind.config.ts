import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "cgit-blue": "#214daa",
        "cgit-red": "#f40000",
        "cgit-dark": "#000000",
        "cgit-surface": "#080d18",
        "cgit-card": "#0d1524",
        "cgit-border": "rgba(255,255,255,0.08)",
        "cgit-muted": "rgba(255,255,255,0.55)",
      },
      fontFamily: {
        teko: ["Teko", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
      },
      backgroundImage: {
        "cgit-gradient": "linear-gradient(to right, #214daa, #f40000)",
        "cgit-gradient-135": "linear-gradient(135deg, #214daa, #f40000)",
        "cgit-gradient-hover": "linear-gradient(to right, #c30000, #1a3e88)",
        "hero-mesh":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(33,77,170,0.3), transparent), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(244,0,0,0.15), transparent)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "gradient-flow": "gradientFlow 4s ease infinite",
        float: "floatUpDown 4s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        pulse: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        gradientFlow: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        floatUpDown: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      boxShadow: {
        "cgit-glow": "0 0 40px rgba(33,77,170,0.25)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
