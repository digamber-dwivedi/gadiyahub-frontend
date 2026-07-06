// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx}",
    "./src/components/**/*.{ts,tsx,js,jsx}",
    "./src/screen/**/*.{ts,tsx,js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e3eaf8",
          100: "#c2d0f0",
          200: "#99afe4",
          300: "#708eda",
          400: "#4974d1",
          500: "#20569C",
          600: "#1b4a82",
          700: "#153a63",
          800: "#102b46",
          900: "#0a1b27",
          DEFAULT: "#20569C",
        },
      },

      backgroundSize: {
        full: "100% 100%",
      },
    },
  },

  plugins: [
    require("@tailwindcss/typography"), // ✅ CKEditor content styling
    require("daisyui"),
  ],

  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#20569C",
          "primary-focus": "#1b4a82",
          "primary-content": "#ffffff",
          secondary: "#64748b",
          accent: "#37cdbe",
          neutral: "#3d4451",
          "base-100": "#ffffff",
          info: "#3abff8",
          success: "#36d399",
          warning: "#fbbd23",
          error: "#f87272",
          "base-content": "#6C6354",
          "base-bg-color":"#E8EEF5"
        },
      },
    ],
  },
};