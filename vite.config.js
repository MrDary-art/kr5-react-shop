import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, cpSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const pages = ["index", "catalog", "saved", "about", "contacts", "bag", "cart", "product", "order", "success"];

function legacySite() {
  const rewrite = (req, _res, next) => {
    if (req.url?.split("?")[0] === "/order/success") req.url = "/success.html";
    next();
  };
  return {
    name: "flora-pages",
    configureServer(server) { server.middlewares.use(rewrite); },
    configurePreviewServer(server) { server.middlewares.use(rewrite); },
    closeBundle() {
      if (existsSync("dist")) {
        cpSync("images", resolve("dist/images"), { recursive: true });
        const successDirectory = resolve("dist/order/success");
        mkdirSync(successDirectory, { recursive: true });
        copyFileSync(resolve("dist/success.html"), resolve(successDirectory, "index.html"));
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), legacySite()],
  build: { rollupOptions: { input: Object.fromEntries(pages.map((page) => [page, resolve(`${page}.html`)])) } }
});
