/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["'Space Grotesk'", "'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      colors: {
        canvas: {
          DEFAULT: "#f8fafc",
          subtle: "#f1f5f9",
          surface: "#ffffff",
          elevated: "#ffffff",
          border: "#e2e8f0",
        },
        accent: {
          DEFAULT: "#2563eb",
          bright: "#3b82f6",
          steel: "#0ea5e9",
        }
      }
    },
  },
  plugins: [],
}
