/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#09090B", paper: "#F4F1EA", acid: "#C9FF3B", muted: "#85857F" },
    fontFamily: { sans: ["Inter", "sans-serif"], display: ["Space Grotesk", "sans-serif"], mono: ["DM Mono", "monospace"] }
  }},
  plugins: []
};
