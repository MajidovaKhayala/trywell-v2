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
        brand: {
          50: "#eef7ff",
          100: "#d8edff",
          200: "#bbdfff",
          300: "#8ecaff",
          400: "#5aaeff",
          500: "#2f8cff",
          600: "#1f6ee6",
          700: "#1957c8",
          800: "#1a489f",
          900: "#1a3f7d",
          950: "#11274d"
        },
        navy: "#081a38",
        ink: "#10213d",
        sand: "#f5f8fc"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(8, 26, 56, 0.12)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(47,140,255,0.35), transparent 32%), linear-gradient(135deg, #081a38 0%, #113b7a 50%, #0a7bdc 100%)"
      }
    }
  },
  plugins: []
};

export default config;
