import { defineConfig } from "astro/config";
import shirones from "shirones";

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
      // Override individual components by mirroring the theme's structure in
      // `src/components/`, or point at them explicitly:
      // components: { "atoms/blog/PostCard": "./src/components/PostCard.astro" },
    }),
  ],
});
