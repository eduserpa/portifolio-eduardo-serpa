import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { cobalto: "#2B2FD4", tinta: "#0D0D22", papel: "#F1F2F8", sinal: "#FFC933" },
      fontFamily: {
        sans: ["Archivo", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
