import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f2fbe8",
          100: "#def5c8",
          200: "#c4e99a",
          300: "#9fd969",
          400: "#79c447",
          500: "#4da52b",
          600: "#3b8422",
          700: "#2f681e"
        },
        sky: {
          50: "#effbff",
          100: "#d8f3ff",
          200: "#b5e9ff",
          300: "#83d9ff",
          400: "#49c3ff",
          500: "#1caaf2"
        },
        sun: {
          50: "#fffceb",
          100: "#fff5bf",
          200: "#ffe97c",
          300: "#ffd945",
          400: "#ffc622"
        },
        peach: {
          50: "#fff3eb",
          100: "#ffe2d1",
          200: "#ffc4a6",
          300: "#ffa071"
        }
      },
      borderRadius: {
        blob: "2.5rem"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 40px rgba(57, 97, 31, 0.12)",
        card: "0 12px 28px rgba(18, 62, 90, 0.08)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(255, 248, 176, 0.45), transparent 40%), radial-gradient(circle at 80% 80%, rgba(120, 212, 255, 0.3), transparent 35%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        pulseSlow: "pulseSlow 5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
