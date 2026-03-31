import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        boda: {
          beige: "#F5EFE0",
          cream: "#FDFAF5",
          brown: "#3D2B1F",
          gold: "#C5A55A",
          "gold-light": "#D4B98A",
          silver: "#A8A9AD",
          "brown-mid": "#8B7355",
          "beige-dark": "#E8DCC8",
          "beige-card": "#F9F3E5",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        lato: ["var(--font-lato)", "sans-serif"],
      },
      backgroundImage: {
        texture: "url('/Recursos/fondo/texturaFONDO.jpg')",
        "texture-02": "url('/Recursos/fondo/texturafondo02.png')",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
