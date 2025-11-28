/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
                "app-black": "#121212",
            },
    },
  },
  plugins: [
  require('tailwind-scrollbar-hide')
]

}