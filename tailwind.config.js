/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
          950: "#450a0a",
        },
        dark: {
          100: "#1e1e1e",
          200: "#181818",
          300: "#141414",
          400: "#0f0f0f",
          500: "#0a0a0a",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        heading: ["Roboto", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("daisyui")],
  daisyui: {
    themes: [
      {
        "dark-red": {
          ...require("daisyui/src/theming/themes")["dark"],
          primary: "#ef4444",
          secondary: "#dc2626",
          accent: "#f87171",
          neutral: "#1e1e1e",
          "base-100": "#141414",
          "base-200": "#0f0f0f",
          "base-300": "#0a0a0a",
          info: "#3b82f6",
          success: "#22c55e",
          warning: "#f59e0b",
          error: "#ef4444",
        },
      },
    ],
  },
};
