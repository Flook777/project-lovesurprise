import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // สำคัญมาก: บอก Tailwind ว่าโค้ดเราอยู่ที่ไหน
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;