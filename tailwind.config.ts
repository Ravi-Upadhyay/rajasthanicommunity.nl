import type { Config } from 'tailwindcss';

// Palette from design/color_palette.pdf (see project_instructions.md §6).
// Role mapping here is a first pass — gets validated in Stage 2 (style guide).
const config: Config = {
  content: [
    "./src/**/*.{astro,js,ts,jsx,tsx,md}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6E00',
        secondary: '#084CAB',
        accent: '#EB1F63',
        highlight: '#FFB300',
        tertiary: '#2A5C24',
        offwhite: '#F4E3C3',
        deepcharcoal: '#372F2F',
      },
    },
  },
  plugins: [],
};

export default config;
