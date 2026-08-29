import type { Config } from 'tailwindcss';

/**
 * tailwind.config.ts
 * --------------------------------------------------------------------------
 * `theme.extend` ADDS to Tailwind's defaults rather than replacing them —
 * see https://tailwindcss.com/docs/theme#extending-the-default-theme.
 * That means every stock utility (flex, px-4, rounded-full, ...) still
 * works; we're only adding the RCN-specific colors and fonts on top.
 *
 * Where these values come from: design/color_palette.pdf + the Claude
 * Design mockup's style-guide artboard (project_instructions.md §6).
 * The same 7 hex values also live in src/styles/main.css as CSS custom
 * properties — see the comment there for why, and keep both in sync.
 */
const config: Config = {
  // Tells Tailwind which files to scan for class names, so unused
  // utilities can be purged from the production build. Docs:
  // https://tailwindcss.com/docs/content-configuration
  content: [
    "./src/**/*.{astro,js,ts,jsx,tsx,md}",
  ],
  theme: {
    extend: {
      // Usage: bg-primary, text-secondary, border-accent, etc.
      // See src/styles/main.css §2 for the role of each color.
      colors: {
        primary: '#FF6E00',
        secondary: '#084CAB',
        accent: '#EB1F63',
        highlight: '#FFB300',
        tertiary: '#2A5C24',
        offwhite: '#F4E3C3',
        deepcharcoal: '#372F2F',
      },

      // Three font families for three distinct jobs — never mix them up:
      //   font-sans        → Karla, all body copy (this OVERRIDES
      //                       Tailwind's default `font-sans` stack, so
      //                       plain <p> text is Karla without extra classes)
      //   font-display      → Playfair Display, headings only (H1/H2)
      //   font-devanagari   → Tiro Devanagari Hindi, greetings & event
      //                       names only — never for English body copy
      // The actual font FILES are fetched via Google Fonts <link> tags in
      // BaseLayout.astro; this just tells Tailwind what to call them.
      // Docs: https://tailwindcss.com/docs/font-family
      fontFamily: {
        sans: ['Karla', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        devanagari: ['"Tiro Devanagari Hindi"', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
