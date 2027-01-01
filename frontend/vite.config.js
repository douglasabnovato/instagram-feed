/* Build com Vite (substitui react-scripts 3) e testes com Vitest */
/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { tagsDoFeed } from "./src/lib/anteciparFeed.js";

/* No build, põe no index.html as tags que adiantam o feed, com o endereço da API do ambiente (#120) */
const anteciparFeed = (apiUrl) => ({ name: "antecipar-feed", apply: "build", transformIndexHtml: () => tagsDoFeed(apiUrl) });

export default defineConfig(({ mode }) => ({
  plugins: [react(), anteciparFeed(loadEnv(mode, process.cwd()).VITE_API_URL)],
  build: { outDir: "build" },
  test: { environment: "jsdom" },
}));
/* Fim de vite.config.js */
