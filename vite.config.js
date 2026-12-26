import { readFileSync } from "node:fs";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

export default defineConfig({
  plugins: [react()],
  // package.json is the single place the advertised version lives; the badge and the hero eyebrow
  // both read it from here.
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
});
