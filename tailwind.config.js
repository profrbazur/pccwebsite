/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pcc: {
          green: {
            50: "#eef7f0",
            100: "#d6ecdc",
            200: "#aed9ba",
            300: "#7dbf91",
            400: "#4c9f68",
            500: "#2f8149",
            600: "#1f6739",
            700: "#1a5230",
            800: "#154129",
            900: "#0f2e1d",
            950: "#081a11",
          },
          gold: {
            400: "#e0b64f",
            500: "#c99a2e",
            600: "#a87b1f",
          },
        },
      },
      fontFamily: {
        serif: [
          "Source Serif 4",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
        sans: [
          "Inter",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "80rem",
      },
      // Small, deliberately limited motion system — reuse these tokens
      // instead of inventing new durations/easings per component.
      transitionTimingFunction: {
        standard: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        180: "180ms",
        220: "220ms",
        280: "280ms",
        380: "380ms",
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        // Section-reveal-on-scroll (Reveal component) and route-change fade.
        "fade-rise": "fade-rise 380ms cubic-bezier(0.4,0,0.2,1) both",
        "page-fade": "fade-rise 280ms cubic-bezier(0.4,0,0.2,1) both",
        "fade-in": "fade-in 220ms cubic-bezier(0.4,0,0.2,1) both",
      },
    },
  },
  plugins: [],
};
