import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#050507",
        surface: "#0A0B10",
        glow: "#22D3EE",
        core: "#8B5CF6",
        ink: { DEFAULT: "#E6E8EC", mute: "#A0A6B1", dim: "#7C8493" },
      },
      fontFamily: {
        display: ['"Clash Display"', "Satoshi", '"Inter Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 32px -4px rgba(34,211,238,0.55)",
      },
    },
  },
  plugins: [],
};
export default config;
