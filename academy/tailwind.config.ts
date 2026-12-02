import type { Config } from "tailwindcss";

/**
 * Black Lotus Academy palette.
 *
 * Built from the Rising Lotus logo: obsidian, the logo's brass golds, and a
 * concrete-gray canvas that reads as a job site rather than a classroom.
 *
 * `blue` is remapped to brass on purpose. The lesson engine came over from the
 * BEOC Digital Skills Portal, where blue was the accent, and remapping the
 * scale re-skins every inherited component without touching each file.
 * Green, red and amber keep their meaning (right, wrong, caution).
 */
const brass = {
  50: "#FBF7EC",
  100: "#F5EBCF",
  200: "#EBD79F",
  300: "#E0B453",
  400: "#C9982F",
  500: "#B5862A",
  600: "#8A6519",
  700: "#7A5A17",
  800: "#5E4512",
  900: "#41300D",
};

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // Program accents are class strings in content data files.
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: brass,
        blue: brass,
        indigo: brass,
        brass,
        obsidian: {
          DEFAULT: "#0A090C",
          900: "#0A090C",
          800: "#15131A",
          700: "#211E27",
          600: "#2E2A35",
        },
        ink: {
          DEFAULT: "#0A090C",
          soft: "#45464B",
          muted: "#63656B",
          line: "#DAD8D2",
          canvas: "#ECEBE7",
        },
        accent: {
          50: "#FFF8EB",
          100: "#FFF3DB",
          200: "#FFE2A8",
          300: "#FFCD6B",
          400: "#FFB020",
          500: "#E08F00",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-body)", "system-ui", "sans-serif"],
        grotesk: ["var(--font-body)", "system-ui", "sans-serif"],
        cinzel: ["var(--font-cinzel)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
