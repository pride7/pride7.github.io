/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme")

// Tighter article spacing than the typography defaults, which are tuned for English text
const articleSpacing = {
  css: [
    {
      "p, ul, ol": { marginTop: "0.9em", marginBottom: "0.9em" },
      h2: { marginTop: "1.5em", marginBottom: "0.6em" },
      h3: { marginTop: "1.4em", marginBottom: "0.5em" },
    },
  ],
}

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue,mjs}"],
  darkMode: "class", // allows toggling dark mode manually
  theme: {
    extend: {
      fontFamily: {
        sans: ["Roboto", "sans-serif", ...defaultTheme.fontFamily.sans],
      },
      typography: { base: articleSpacing, lg: articleSpacing },
      boxShadow: {
        glass: "inset 0 0 0 1px var(--glass-edge), 0 8px 20px -14px var(--glass-shadow)",
        "glass-float": "inset 0 0 0 1px var(--glass-edge), 0 12px 32px -8px var(--glass-shadow), 0 0 0 1px rgb(0 0 0 / 0.04)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
