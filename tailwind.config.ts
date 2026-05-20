import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        softly: {
          background: "#1A1A1B",
          sage: "#2A2A2E",
          lavender: "#3D3D45",
          coral: "#ff007a",
          violet: "#4d3dff",
          cyan: "#00d2ff",
          peach: "#ff4d8a",
          text: "#FAFAFA",
          muted: "rgba(250, 250, 250, 0.55)",
        },
        ink: {
          primary: "#FAFAFA",
          muted: "rgba(250, 250, 250, 0.55)",
          dim: "rgba(250, 250, 250, 0.35)",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "Outfit", "sans-serif"],
        reenie: ["var(--font-reenie)", "Reenie Beanie", "cursive"],
        mono: ["Cascadia Code", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(0,0,0,0.45)",
        "soft-deep": "0 40px 100px rgba(0,0,0,0.5)",
        prismatic: "0 40px 100px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(-10px)" },
          "50%": { transform: "translateY(10px)" },
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        reveal: "reveal 0.8s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
