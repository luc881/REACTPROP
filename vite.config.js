import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Evita que Vite convierta archivos grandes en base64
    assetsInlineLimit: 0,
  },
});
