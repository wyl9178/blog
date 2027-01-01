import { defineConfig } from "astro/config";
import shirones from "shirones";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Collect every character used by the project's own source files.
 * The theme's font subsetter scans content/config/i18n, but not custom pages
 * and components — feed those characters through `fonts.extraCharacters`
 * so the subset font covers the whole site.
 */
function collectSourceCharacters(dir) {
  const chars = new Set();
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(astro|svelte|tsx?|jsx?|mjs|mdx?)$/.test(entry.name)) {
        for (const ch of fs.readFileSync(full, "utf8")) {
          if (ch.charCodeAt(0) > 31) chars.add(ch);
        }
      }
    }
  };
  walk(dir);
  return [...chars].sort().join("");
}

const extraCharacters = collectSourceCharacters(
  fileURLToPath(new URL("./src", import.meta.url)),
);

// Site-level settings (site URL, base, title, theme colour, fonts, …) live in
// `shirones/config/` so they stay typed and version-controlled with your
// content. This file only wires the theme in.
export default defineConfig({
  vite: {
    plugins: [
      {
        name: "shirones-material-color-noexternal",
        // Astro's Vite environment setup does not carry the theme's
        // ssr.noExternal into every server-side environment; the prerender
        // environment still externalized this package, whose ESM files use
        // extensionless imports that Node cannot resolve. Bundle it there too.
        configEnvironment(name) {
          if (name === "ssr" || name === "astro" || name === "prerender") {
            return {
              resolve: { noExternal: ["@material/material-color-utilities"] },
            };
          }
        },
      },
    ],
  },
  integrations: [
    shirones({
      fonts: { extraCharacters },
      // Override individual components by mirroring the theme's structure in
      // `src/components/`, or point at them explicitly:
      // components: { "atoms/blog/PostCard": "./src/components/PostCard.astro" },
    }),
  ],
});
