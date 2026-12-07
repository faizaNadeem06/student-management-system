import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages project site: https://faizanadeem06.github.io/student-management-system/
  base: process.env.GITHUB_PAGES === "true" ? "/student-management-system/" : "/",
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
