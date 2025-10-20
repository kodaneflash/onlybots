import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // OnlyFans Brand Colors - Primary
        of: {
          blue: "#00A5DF",      // Primary blue
          white: "#FFFFFF",     // Pure white
        },
        // OnlyFans Brand Colors - Secondary
        "of-midnight": "#003057",      // Deep midnight blue
        "of-dark-gray": "#2B5B6C",     // Dark blue-gray
        "of-blue-gray": "#6197B0",     // Mid blue-gray
        "of-soft-blue": "#9BD3DD",     // Soft light blue
      },
      fontFamily: {
        sans: ["var(--font-apercu)", "system-ui", "sans-serif"],
      },
    },
  },
};

export default config;
