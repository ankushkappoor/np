import { defineConfig } from "vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

// Serve and build the site as plain static files. Every .html page is copied
// as-is, and the root-level css/js files stay unminified at the root — the
// deployed site matches the source files exactly.
const rootFiles = [
  "style.css",
  "main.js",
  "config.js",
  "contact-form.js",
];

const copyRootFiles = () => ({
  name: "copy-root-files",
  apply: "build",
  closeBundle() {
    mkdirSync("dist", { recursive: true });
    for (const file of rootFiles) {
      copyFileSync(resolve(__dirname, file), resolve(__dirname, "dist", file));
    }
  },
});

export default defineConfig({
  appType: "mpa",
  base: "./",
  plugins: [copyRootFiles()],
  build: {
    rollupOptions: {
      input: {
        home: "index.html",
        about: "about.html",
        skills: "skills.html",
        projects: "projects.html",
        education: "education.html",
        contact: "contact.html",
      },
      output: {
        entryFileNames: "main.js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});
