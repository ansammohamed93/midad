import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// المنشور من docs/ على GitHub Pages تحت /midad/، فالـ base لازم يطابق اسم الريبو.
export default defineConfig({
  base: "/midad/",
  plugins: [react()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
