import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//     darkMode: "class", // 👈 enable class-based dark mode

//   plugins: [
//     tailwindcss(),
//   ],
// })
// tailwind.config.js
export default {
  darkMode: "class", // must be class-based
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    tailwindcss(),
  ],
};
