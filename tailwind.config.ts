import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#0b1020", aura: "#6d5cff", mint: "#19c2a6" }, fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] } } },
  plugins: [],
};
export default config;
