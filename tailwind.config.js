/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "Inter", "system-ui"],
        display: ["Sora", "Inter", "system-ui"],
        serif: ["Instrument Serif", "serif"],
        mono: ["Fira Code", "ui-monospace", "SFMono-Regular"]
      }
    }
  },
  plugins: []
};
