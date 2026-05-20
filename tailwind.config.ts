import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        softly: {
          background: "#FDFCF8",
          sage: "#E8EFE8",
          lavender: "#EFEDF4",
          coral: "#FFB7B2",
          peach: "#FFE4E1",
          text: "#292524",
          muted: "#78716C",
        },
        ink: {
          primary: "#292524",
          muted: "#78716C",
          dim: "#A8A29E",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "Outfit", "sans-serif"],
        reenie: ["var(--font-reenie)", "Reenie Beanie", "cursive"],
        mono: ["Cascadia Code", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(0,0,0,0.05)",
        "soft-deep": "0 18px 45px -18px rgba(41,37,36,0.22)",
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
