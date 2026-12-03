import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        ink: {
          DEFAULT: "#111318",
          soft: "#2A2E37",
        },
        muted: "#5D6370",
        line: "#E4E2DC",
        accent: {
          DEFAULT: "#1F5EFF",
          ink: "#1747C6",
          wash: "#EAF0FF",
        },
        night: {
          DEFAULT: "#0E1014",
          raised: "#171A21",
          line: "#262A33",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "76rem",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
    },
  },
  plugins: [],
};

export default config;
