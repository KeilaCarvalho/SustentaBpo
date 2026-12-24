import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Gera o site pronto (HTML estático) em dist/client, para qualquer hospedagem comum.
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({ prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    viteReact(),
  ],
});
