import { defineConfig } from "vite";
import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const articlesDir = resolve(root, "articles");

const articleInputs = {};
if (existsSync(articlesDir)) {
  readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .forEach((entry) => {
      const indexHtml = resolve(articlesDir, entry.name, "index.html");
      if (existsSync(indexHtml)) {
        articleInputs[`articles/${entry.name}`] = indexHtml;
      }
    });
}

const articlesIndexHtml = resolve(articlesDir, "index.html");
const notFoundHtml = resolve(root, "404.html");

export default defineConfig({
  base: "/portfolio/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        ...(existsSync(articlesIndexHtml) ? { articles: articlesIndexHtml } : {}),
        ...(existsSync(notFoundHtml) ? { 404: notFoundHtml } : {}),
        ...articleInputs,
      },
    },
  },
});
