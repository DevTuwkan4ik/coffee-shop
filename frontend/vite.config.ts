import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base задаётся через VITE_BASE:
//  - GitHub Pages: "/coffee-shop/" (см. workflow)
//  - Docker/локально: "/" (по умолчанию)
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
